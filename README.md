# DevFeed

A Hacker News story viewer with a Next.js frontend and an Express API. The API fetches stories through [`hackerNewsService.js`](backend/src/services/hackerNewsService.js); the frontend displays them in a web interface.

## Run locally

Install dependencies in both directories:

```sh
cd backend
npm install
cd ../frontend
npm install
npm run dev
```

The frontend's `dev` script starts both Next.js and the backend. `NEXT_PUBLIC_API_URL` can be used to configure the frontend API URL; see [`frontend/src/lib/api.js`](frontend/src/lib/api.js).

Run `npm test` separately in `frontend/` and `backend/` for the respective test suites.
