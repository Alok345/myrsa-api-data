const express = require('express');
const cors = require('cors');
const HackerNewsService = require('./services/hackerNewsService');
const StoriesController = require('./controllers/storiesController');
const createStoriesRouter = require('./routes/storiesRoutes');

const createApp = () => {
    const app = express();

    app.use(cors());
    app.use(express.json());

    const hackerNewsService = new HackerNewsService();
    const storiesController = new StoriesController(hackerNewsService);

    app.use('/api/stories', createStoriesRouter(storiesController));

    // Health check
    app.get('/health', (req, res) => res.json({ status: 'ok' }));

    return app;
};

module.exports = createApp;
