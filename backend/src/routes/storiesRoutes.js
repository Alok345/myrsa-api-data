const express = require('express');

const createStoriesRouter = (storiesController) => {
    const router = express.Router();

    router.get('/', storiesController.getNewestStories);
    router.get('/:id', storiesController.getStoryById);

    return router;
};

module.exports = createStoriesRouter;
