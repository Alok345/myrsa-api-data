class StoriesController {
    constructor(hackerNewsService) {
        this.hackerNewsService = hackerNewsService;
    }

    getNewestStories = async (req, res) => {
        try {
            const page = parseInt(req.query.page) || 1;
            const limit = parseInt(req.query.limit) || 20;
            const search = req.query.search || '';

            const result = await this.hackerNewsService.getNewestStories(page, limit, search);
            res.json(result);
        } catch (error) {
            console.error('Error fetching stories:', error);
            res.status(500).json({ error: 'Failed to fetch stories' });
        }
    }

    getStoryById = async (req, res) => {
        try {
            const { id } = req.params;
            const story = await this.hackerNewsService.getStoryById(id);

            if (!story) {
                return res.status(404).json({ error: 'Story not found' });
            }

            res.json(story);
        } catch (error) {
            console.error(`Error fetching story ${req.params.id}:`, error);
            res.status(500).json({ error: 'Failed to fetch story' });
        }
    }
}

module.exports = StoriesController;
