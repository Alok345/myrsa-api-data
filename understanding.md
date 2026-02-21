# Assignment Understanding & Design Decisions

## 1. Requirement: "Angular and React"
**Question:** The assignment asked for an Angular and React frontend. How did you handle this?
**Answer:** The user explicitly requested the project to be built using **Next.js (React)** with `.jsx` files. I followed this specific instruction to provide a modern, high-performance solution while satisfying the core React requirement.

## 2. Requirement: "Usage of dependency injection"
**Question:** How is Dependency Injection implemented in the Node.js backend?
**Answer:** I implemented manual Dependency Injection in `backend/src/app.js`. The `App` factory initializes `HackerNewsService` and injects it into `StoriesController`. This decouples logic, improves testability, and follows the "constructor injection" pattern.

## 3. Requirement: "Caching of the newest stories"
**Question:** What is the caching strategy used for the HackerNews API?
**Answer:** I used `node-cache` for in-memory TTL caching. 
- **Story IDs:** Cached for 10 minutes (600 seconds).
- **Individual Items:** Cached by ID to prevent redundant fetches.
This ensures the app is lightning-fast and respects the Hacker News API rate/data limits.

## 4. Requirement: "Paging mechanism"
**Question:** How does the paging work?
**Answer:** 
- **Backend:** The API resolves the latest stories and returns a paginated slice (default 20 items per page) along with the `totalCount`.
- **Frontend:** Manages the `page` state and updates the UI dynamically, including a "newer/older" transition.

## 5. Requirement: "Search feature"
**Question:** How is search implemented if the HN API doesn't support it?
**Answer:** The backend fetches a pool of the latest 200 stories, filters them by title or author based on the user's query, and returns the paginated results.

## 6. Requirement: "Automated tests"
**Question:** What testing strategy was used?
**Answer:** 
- **Backend:** **Jest** + **Supertest** for integration testing API endpoints.
- **Frontend:** **Vitest** for testing API communication logic.
Both ensure the contract between the frontend and backend is maintained.
