const axios = require('axios');
const NodeCache = require('node-cache');

class HackerNewsService {
  constructor(cache = new NodeCache({ stdTTL: 600 })) {
    this.cache = cache;
    this.baseUrl = 'https://hacker-news.firebaseio.com/v0';
  }

  async getNewestStoryIds() {
    const cacheKey = 'newest_story_ids';
    let ids = this.cache.get(cacheKey);

    if (!ids) {
      const response = await axios.get(`${this.baseUrl}/newstories.json`);
      ids = response.data;
      this.cache.set(cacheKey, ids);
    }

    return ids;
  }

  async getStoryById(id) {
    const cacheKey = `story_${id}`;
    let story = this.cache.get(cacheKey);

    if (!story) {
      const response = await axios.get(`${this.baseUrl}/item/${id}.json`);
      story = response.data;
      this.cache.set(cacheKey, story);
    }

    return story;
  }

  async getNewestStories(page = 1, limit = 20, searchTerm = '') {
    const allIds = await this.getNewestStoryIds();

    const maxToFetch = 200;
    const idsToFetch = allIds.slice(0, maxToFetch);

    const storyPromises = idsToFetch.map(id => this.getStoryById(id));
    let stories = await Promise.all(storyPromises);

    stories = stories.filter(s => s && s.type === 'story' && !s.deleted && !s.dead);

    // Apply search filter
    if (searchTerm) {
      const lowerSearch = searchTerm.toLowerCase();
      stories = stories.filter(s =>
        (s.title && s.title.toLowerCase().includes(lowerSearch)) ||
        (s.by && s.by.toLowerCase().includes(lowerSearch))
      );
    }

    // Pagination
    const totalCount = stories.length;
    const startIndex = (page - 1) * limit;
    const paginatedStories = stories.slice(startIndex, startIndex + limit);

    return {
      stories: paginatedStories,
      totalCount,
      page,
      limit
    };
  }
}

module.exports = HackerNewsService;
