# `myrsa-api-data`

## ✨ DevFeed - A Premium Hacker News Story Viewer

[![Repo Status](https://img.shields.io/badge/Status-Active-brightgreen.svg?style=for-the-badge)](https://github.com/Alok345/myrsa-api-data)
[![License](https://img.shields.io/github/license/Alok345/myrsa-api-data?style=for-the-badge)](LICENSE)
[![GitHub Stars](https://img.shields.io/github/stars/Alok345/myrsa-api-data?style=for-the-badge&color=gold)](https://github.com/Alok345/myrsa-api-data/stargazers)
[![GitHub Forks](https://img.shields.io/github/forks/Alok345/myrsa-api-data?style=for-the-badge&color=blue)](https://github.com/Alok345/myrsa-api-data/network/members)
[![Owner](https://img.shields.io/badge/Owner-Alok345-blue.svg?style=for-the-badge)](https://github.com/Alok345)

---

### **🚀 Project Summary**

`myrsa-api-data` hosts **DevFeed**, a cutting-edge, full-stack application meticulously crafted to deliver an unparalleled experience for exploring the latest stories from Hacker News. Conceived as a recruitment assignment, DevFeed showcases exemplary modern web development practices, a robust clean architecture, and a visually captivating user interface.

Dive into a seamless browsing experience where performance meets aesthetics, featuring real-time data fetching, intelligent caching, and a design system that makes interacting with Hacker News a true pleasure.

---

### **🌟 Key Features**

DevFeed is engineered with a focus on both user experience and technical excellence, providing a feature-rich environment for browsing Hacker News stories.

#### **💻 Frontend (Next.js & React)**

*   **Premium Dashboard UI**: A meticulously designed, dark-themed interface featuring a sophisticated sidebar layout, subtle glassmorphism effects, and modern, elegant typography for an immersive browsing experience.
*   **Micro-Animations & Transitions**: Fluid and delightful micro-interactions, powered by `framer-motion`, bringing the UI to life with smooth transitions, hover effects, and animated components.
*   **Intelligent Search**: An advanced, real-time search functionality allowing users to effortlessly filter stories by title, author, or any keyword, enhanced with efficient debouncing for optimal performance.
*   **Smooth Pagination**: Navigate through hundreds of stories with elegant and responsive pagination controls, ensuring an organized and effortless browsing flow.
*   **Fully Responsive Design**: A pixel-perfect layout that adapts flawlessly across all device types – from mobile phones and tablets to high-resolution desktop displays.

#### **⚙️ Backend (Node.js & Express)**

*   **Clean Architecture with Dependency Injection**: A highly modular and decoupled backend structure leveraging Dependency Injection for enhanced testability, maintainability, and scalability.
*   **Smart Caching Mechanism**: Implements an intelligent in-memory caching system (`node-cache`) to drastically reduce response times, minimize external API calls, and respect Hacker News API rate limits.
*   **Robust RESTful API**: Provides a well-structured and intuitive set of RESTful endpoints, offering paginated and searchable story data to the frontend client.
*   **Comprehensive Automated Testing**: A robust suite of unit and integration tests ensuring the reliability, integrity, and stability of the data layer and business logic.

---

### **🛠️ Technology Stack**

DevFeed is built using a modern and powerful set of technologies for a high-performance, scalable, and maintainable application.

#### **Frontend**
![Next.js](https://img.shields.io/badge/Next.js-000000?style=for-the-badge&logo=next.js&logoColor=white)
![React](https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)
![Framer Motion](https://img.shields.io/badge/Framer_Motion-0055FF?style=for-the-badge&logo=framer&logoColor=white)
![Lucide React](https://img.shields.io/badge/Lucide_React-black?style=for-the-badge&logo=lucide&logoColor=white)
![Vitest](https://img.shields.io/badge/Vitest-6E93D0?style=for-the-badge&logo=vitest&logoColor=white)

#### **Backend**
![Node.js](https://img.shields.io/badge/Node.js-43853D?style=for-the-badge&logo=node.js&logoColor=white)
![Express.js](https://img.shields.io/badge/Express.js-000000?style=for-the-badge&logo=express&logoColor=white)
![Axios](https://img.shields.io/badge/Axios-5A29E4?style=for-the-badge&logo=axios&logoColor=white)
![Node-Cache](https://img.shields.io/badge/Node--Cache-F7DF1E?style=for-the-badge&logoColor=black)
![Jest](https://img.shields.io/badge/Jest-C21325?style=for-the-badge&logo=jest&logoColor=white)
![Supertest](https://img.shields.io/badge/Supertest-000000?style=for-the-badge&logoColor=white)

#### **Styling**
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white) (with a custom-engineered design system)

---

### **📂 Project Structure**

The repository is organized into distinct `backend` and `frontend` directories, promoting a clear separation of concerns and ease of development.

```
myrsa-api-data/
├── README.md
├── backend/
│   ├── .env.example                # Example environment variables for backend
│   ├── src/                        # Backend source code
│   │   ├── app.ts                  # Main Express application entry point
│   │   ├── config/                 # Configuration files
│   │   ├── controllers/            # API route handlers
│   │   ├── services/               # Business logic and external API interactions
│   │   └── utils/                  # Utility functions
│   ├── tests/                      # Backend unit and integration tests
│   ├── package.json                # Backend dependencies and scripts
│   ├── tsconfig.json               # TypeScript configuration for backend
│   └── vercel.json                 # Vercel deployment configuration for backend
└── frontend/
    ├── .env.example                # Example environment variables for frontend
    ├── public/                     # Static assets
    ├── src/                        # Frontend source code
    │   ├── app/                    # Next.js App Router specific files (pages, layout)
    │   ├── components/             # Reusable React components
    │   ├── lib/                    # Utility functions and hooks
    │   └── styles/                 # Global styles and custom design system
    ├── tests/                      # Frontend logic tests
    ├── package.json                # Frontend dependencies and scripts
    └── next.config.js              # Next.js configuration
```

---

### **🏁 Getting Started**

Follow these steps to set up and run DevFeed locally on your machine.

#### **Prerequisites**

Before you begin, ensure you have the following installed:

*   **Node.js**: [LTS version recommended](https://nodejs.org/en/download/)
*   **npm** (Node Package Manager): Usually comes with Node.js

#### **1. Clone the Repository**

```bash
git clone https://github.com/Alok345/myrsa-api-data.git
cd myrsa-api-data
```

#### **2. Backend Setup & Run**

Navigate to the `backend` directory, install dependencies, and start the server.

```bash
cd backend
npm install
```

Create a `.env` file in the `backend` directory based on `.env.example`.
*(For this project, typically no sensitive keys are needed for Hacker News API, but it's good practice)*

```bash
# Example .env content if needed (adjust as per actual backend needs)
# PORT=4000
```

Start the backend server:

```bash
npm run dev # or `npm start` depending on scripts
```

The backend API will be running at `http://localhost:4000`.

#### **3. Frontend Setup & Run**

In a **new terminal window**, navigate to the `frontend` directory, install dependencies, and start the development server.

```bash
cd ../frontend # Go back to root, then into frontend
npm install
```

Create a `.env.local` file in the `frontend` directory based on `.env.example`.
Crucially, specify the backend API URL:

```bash
# .env.local content for frontend
NEXT_PUBLIC_API_URL=http://localhost:4000/api
```

Start the frontend development server:

```bash
npm run dev
```

The frontend application will be available at `http://localhost:3000`.

---

### **🌐 Deployment on Vercel**

For optimal reliability and performance, it is recommended to deploy DevFeed's **Backend** and **Frontend** as two separate projects on Vercel.

#### **1. Deploy the Backend**

1.  **Create New Project**: Log in to Vercel, click "Add New...", then "Project". Import your `myrsa-api-data` repository.
2.  **Configure Root Directory**: In the project configuration, set the **Root Directory** to `backend`.
3.  **Automatic Detection**: Vercel will automatically detect the settings from `backend/vercel.json` (e.g., framework, build commands).
4.  **Deploy**: Proceed with the deployment.
5.  **Copy API URL**: Once successfully deployed, copy the **Deployment URL** (e.g., `https://api.yourprojectname.vercel.app`). This will be your backend's base URL.

#### **2. Deploy the Frontend**

1.  **Create New Project**: Create another new project in Vercel, importing the *same* `myrsa-api-data` repository.
2.  **Configure Root Directory**: Set the **Root Directory** to `frontend`.
3.  **Environment Variables**: Go to **Project Settings > Environment Variables**.
4.  **Add Variable**: Add a new environment variable:
    *   **Key**: `NEXT_PUBLIC_API_URL`
    *   **Value**: Paste the full backend deployment URL you copied earlier, appended with `/api`.
        *   *Example*: `https://api.yourprojectname.vercel.app/api`
5.  **Deploy**: Deploy the frontend project.

---

### **🧪 Testing**

DevFeed comes with comprehensive tests to ensure reliability and correctness.

#### **Backend Unit & Integration Tests**

To run tests for the backend logic and API endpoints:

```bash
cd backend
npm test
```

#### **Frontend Logic Tests**

To run tests for React components and frontend utilities:

```bash
cd frontend
npm test
```

---

### **📐 Architecture & Principles**

DevFeed is built upon several core architectural principles to ensure a high-quality, maintainable, and performant application.

*   **Dependency Injection (DI)**: The backend employs a Dependency Injection pattern. The main `App` factory initializes various services (e.g., `HackerNewsService`) and cleanly injects them into controllers. This design promotes modularity, testability, and reduces tight coupling between components.
*   **Performance Caching**: To significantly minimize external API calls to Hacker News and reduce latency, story IDs and detailed item data are aggressively cached in-memory for `10 minutes`. This strategy ensures that DevFeed remains lightning-fast, even under heavy load, providing a consistently snappy user experience.
*   **Custom Design System**: The user interface is powered by a custom CSS variables-based design system. This bespoke system facilitates a consistent, dark-mode-first experience with a carefully curated color palette (utilizing `#fb923c` for primary accents) and a refined grid-based layout for optimal visual hierarchy and responsiveness.

---

### **🤝 Contributing**

We welcome contributions to DevFeed! If you have suggestions, bug reports, or want to add new features, please feel free to:

1.  Fork the repository.
2.  Create a new branch (`git checkout -b feature/AmazingFeature`).
3.  Commit your changes (`git commit -m 'Add some AmazingFeature'`).
4.  Push to the branch (`git push origin feature/AmazingFeature`).
5.  Open a Pull Request.

---

### **© License**

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

---

### **👨‍💻 Author**

**Alok345** - Connect on [GitHub](https://github.com/Alok345)

---