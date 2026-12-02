# SAVORA – Taste the Extraordinary

A full-stack restaurant website built with React, TypeScript, Tailwind CSS, Node.js, Express, and MongoDB. SAVORA provides a responsive restaurant experience with a category-based menu and a persistent shopping cart.

## 🌐 Live Demo

🚀 **Visit Website:** https://savora-fullstack.vercel.app/

### Backend API
- **Backend:** https://savora-backend-2bin.onrender.com
- **Menu API:** https://savora-backend-2bin.onrender.com/items

## Features

### Frontend
- Responsive restaurant website with a premium dark-themed interface.
- Separate pages for Home, Menu, About, Offers, and Contact.
- Menu items loaded from the backend API.
- Category-based menu filtering.
- Add items to cart, update quantities, and remove items.
- Cart data is loaded from the backend and persists across page refreshes.
- Client-side navigation using React Router.

### Backend
- REST API built with Node.js and Express.
- MongoDB Atlas database connection using Mongoose.
- Menu API to retrieve and add menu items.
- Cart API to retrieve a cart, add items, update quantities, and remove items.
- Environment variables managed with dotenv.

## Tech Stack

| Area | Technologies |
|---|---|
| Frontend | React, TypeScript, Vite |
| Styling | Tailwind CSS |
| Routing | React Router |
| Icons | Lucide React |
| Backend | Node.js, Express.js |
| Database | MongoDB Atlas, Mongoose |
| API | REST API |

## Project Structure

```text
savora/
├── backend/
│   ├── models/
│   │   ├── Cart.js
│   │   └── Menu.js
│   ├── routes/
│   │   ├── cartRoutes.js
│   │   └── itemRoutes.js
│   ├── .env
│   ├── .gitignore
│   ├── package.json
│   ├── seedMenu.js
│   └── server.js
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── components/
│   │   ├── data/
│   │   ├── pages/
│   │   ├── types/
│   │   ├── App.tsx
│   │   ├── index.css
│   │   └── main.tsx
│   ├── index.html
│   ├── package.json
│   ├── vercel.json
│   └── vite.config.ts
└── README.md
```

## Prerequisites

Install the following before running the project:

- Node.js and npm
- MongoDB Atlas account
- Git

## Installation and Setup

### 1. Clone the repository

```bash
git clone https://github.com/khayalvizhi/da-task-3.git
cd da-task-3
```

### 2. Set up the backend

```bash
cd backend
npm install
```

Create a `.env` file inside the `backend` folder:

```env
PORT=5000
MONGO_URI=your_mongodb_atlas_connection_string
```

Replace the placeholder with your MongoDB Atlas connection string. Do not commit the `.env` file or share database credentials.

Start the backend development server:

```bash
npm run dev
```

The backend runs at:

```text
http://localhost:5000
```

### 3. Set up the frontend

Open another terminal in the project root:

```bash
cd frontend
npm install
npm run dev
```

Vite will display the local frontend address in the terminal, usually:

```text
http://localhost:5173
```

## API Endpoints

### Menu

| Method | Endpoint | Description |
|---|---|---|
| GET | `/items` | Retrieve menu items |
| POST | `/items` | Add a menu item |

### Cart

| Method | Endpoint | Description |
|---|---|---|
| GET | `/cart/:sessionId` | Retrieve the cart for a browser session |
| POST | `/cart/:sessionId/add` | Add an item or increase its quantity |
| PUT | `/cart/:sessionId/update` | Update an item's quantity |
| DELETE | `/cart/:sessionId/:itemId` | Remove an item from the cart |

The frontend uses a browser-generated session ID to associate a cart with a visitor. Cart contents are stored in MongoDB, allowing them to persist across refreshes in that browser.

## Database

The application uses MongoDB Atlas.

- **Menu collection:** stores menu item details such as ID, name, description, price, category, image, and rating.
- **Cart collection:** stores a session ID and the menu item IDs and quantities associated with that session.

To populate the menu collection with the project's sample menu data, run the seed script from the `backend` directory if required:

```bash
node seedMenu.js
```

## Environment Variables

| Variable | Description |
|---|---|
| `PORT` | Port used by the Express server |
| `MONGO_URI` | MongoDB Atlas connection string |

Keep credentials in environment variables. Never upload `.env` files to GitHub.

## Learning Outcomes

Through this project, I practised:

- Building reusable React components with TypeScript.
- Managing component state and side effects with React hooks.
- Creating REST API endpoints using Express.
- Connecting a Node.js backend to MongoDB Atlas using Mongoose.
- Fetching backend data from a React frontend.
- Implementing persistent cart functionality.
- Organising a full-stack application into frontend and backend folders.

