const express = require('express');
const { createClient } = require('@sanity/client');
const { createImageUrlBuilder } = require('@sanity/image-url');
const { toHTML, escapeHTML } = require('@portabletext/to-html');

const client = createClient({
  projectId: 'i3tmvd8j', dataset: 'production',
  apiVersion: '2026-12-01', useCdn: true
});
const builder = createImageUrlBuilder(client);
const img = (source, w, h) => {
  const url = builder.image(source).width(w).auto('format');
  return (h ? url.height(h) : url).url();
};

const router = express.Router();
const wrap = fn => (req, res, next) => fn(req, res).catch(next);

router.get('/blog', wrap(async (req, res) => {
  const posts = await client.fetch(`*[_type == "post" && publishedAt <= now()]
    | order(publishedAt desc){title, "slug": slug.current, excerpt, publishedAt, image}`);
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
