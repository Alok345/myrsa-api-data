import { fetchStories } from '../lib/api'
import { vi } from 'vitest'

describe('API Library', () => {
    beforeEach(() => {
        global.fetch = vi.fn()
    })

    it('fetchStories calls the correct URL', async () => {
        mockFetch({ stories: [], totalCount: 0 })
        await fetchStories(1, 'test', 10)

        expect(global.fetch).toHaveBeenCalledWith(
            expect.stringContaining('/stories?page=1&limit=10&search=test')
        )
    })

    it('fetchStories returns data on success', async () => {
        const mockData = { stories: [{ id: 1 }], totalCount: 1 }
        mockFetch(mockData)

        const result = await fetchStories()
        expect(result).toEqual(mockData)
    })

    it('fetchStories throws error on failure', async () => {
        global.fetch.mockResolvedValueOnce({
            ok: false,
        })

        await expect(fetchStories()).rejects.toThrow('Failed to fetch stories')
    })
})

function mockFetch(data) {
    global.fetch.mockResolvedValueOnce({
        ok: true,
        json: () => Promise.resolve(data),
    })
}
