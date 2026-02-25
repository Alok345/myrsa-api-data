const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:4000/api';

export async function fetchStories(page = 1, search = '', limit = 10, sortBy = 'time', sortOrder = 'desc') {
    const queryParams = new URLSearchParams({
        page: page.toString(),
        limit: limit.toString(),
        search,
        sortBy,
        sortOrder
    });

    const response = await fetch(`${API_BASE_URL}/stories?${queryParams}`);
    if (!response.ok) {
        throw new Error('Failed to fetch stories');
    }
    return response.json();
}
