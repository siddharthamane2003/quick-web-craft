# Website Builder (MERN Stack)

A powerful, user-friendly Website Builder that allows users to create, design, and publish websites using a drag-and-drop interface.

## 🚀 Features
- **User Authentication**: Sign up, Login, and Google Auth.
- **Drag & Drop Editor**: Intuitive interface to build pages with pre-made blocks.
- **Project Management**: Create, rename, and manage multiple websites.
- **Publishing**: Instantly publish your site to a custom subdomain (e.g., `mysite.localhost`).
- **Dynamic Routing**: Automatically serves the correct website based on the subdomain.
- **Block Library**: Admin panel to manage available UI components.

## 🛠 Tech Stack
- **Frontend**: React.js, NextUI, React Router DOM
- **Backend**: Node.js, Express.js
- **Database**: MongoDB (Mongoose)

## 📂 Folder Structure
```
/backend         # API Server
  /api           # Entry point (index.js)
  /config        # DB Connection
  /controllers   # Logic (User, Site, Block)
  /models        # DB Schemas
/frontend        # React Application
  /src/editor    # The core website builder logic
  /src/Pages     # Dashboard and Admin pages
```

## 🏁 How to Run Locally

### 1. Prerequisites
- Node.js installed
- MongoDB installed or a Mongo Cloud URI

### 2. Setup Backend
```bash
cd backend
npm install
# Ensure your .env file or config/database.js has the correct MongoDB URI
node api/index.js
```
*Server runs on port 8080.*

### 3. Setup Frontend
Open a new terminal:
```bash
cd frontend
npm install
npm start
```
*App runs on port 3000.*

### 4. Note on Subdomains
To test the "Publish" feature locally:
1.  Navigate to `localhost:3000` to use the editor.
2.  If you publish a site as `testsite`, you might need to edit your **hosts file** to map `testsite.localhost` to `127.0.0.1` to see the live version locally.

## 📝 License
This project is open source.