const express = require('express');
const favicon = require('serve-favicon');
const path = require('path');

const app = express();
const port = 3000;

// Middleware to parse incoming JSON requests
app.use(express.json());

// Favicon
app.use(favicon(path.join(__dirname, 'public/favicon', 'favicon.ico')));

// Serve static CSS files from the public folder
app.use(express.static('public'));

// Set EJS as the template engine
app.set('view engine', 'ejs');

// CMS Blog
app.use(require('./blog'));

// Index
app.get('/', (req, res) => {
    res.render('index', { title: 'Deutro - Home Page' });
});

// Privacy Policy
app.get('/privacy', (req, res) => res.render('privacy_policy'));

// Terms
app.get('/terms', (req, res) => res.render('terms'));

// Start the server
app.listen(port, () => {
    console.log(`Server is running at http://localhost:${port}`);
});
