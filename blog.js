const express = require('express');

let client, builder, toHTML, escapeHTML;
async function loadSanity() {
  if (client) return;
  const [sanity, image, html] = await Promise.all([
    import('@sanity/client'),
    import('@sanity/image-url'),
    import('@portabletext/to-html')
  ]);
  ({ toHTML, escapeHTML } = html);
  const c = sanity.createClient({
    projectId: 'i3tmvd8j', dataset: 'production',
    apiVersion: '2026-12-01', useCdn: true
  });
  builder = image.createImageUrlBuilder(c);
  client = c;
}

const img = (source, w, h) => {
  const url = builder.image(source).width(w).auto('format');
  return (h ? url.height(h) : url).url();
};

const router = express.Router();
const wrap = fn => (req, res, next) =>
  loadSanity().then(() => fn(req, res)).catch(next);

router.get('/blog', wrap(async (req, res) => {
  const posts = await client.fetch(`*[_type == "post" && publishedAt <= now()]
    | order(publishedAt desc){title, "slug": slug.current, excerpt, publishedAt, image, author}`);
  res.render('blog', { posts, img });
}));

router.get('/blog/:slug', wrap(async (req, res) => {
  const post = await client.fetch(
    `*[_type == "post" && slug.current == $slug && publishedAt <= now()][0]`,
    { slug: req.params.slug });
  if (!post) return res.status(404).send('Post not found');
  const body = toHTML(post.body || [], { components: { types: {
    image: ({ value }) =>
      `<img src="${img(value, 900)}" alt="${escapeHTML(value.alt || '')}" loading="lazy">`
  } } });
  res.render('post', { post, body, img });
}));

module.exports = router;
