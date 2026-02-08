# 🍽️ Recipe Management Application

A full-stack recipe management platform that allows users to create, manage, and interact with recipes. The application focuses on clean UI, scalable state management, and secure authentication.

---

## 🚀 Key Features

- Browse recipes with brief overviews
- View detailed recipe pages with images and full information
- Create new recipes with:
  - Name
  - Description
  - Ingredients
  - Instructions
  - Cooking time
- Edit and update existing recipes
- Delete recipes when no longer needed
- Save / bookmark recipes from other users
- Token-based authentication (Login / Logout)
- Add comments to recipes
- Add reactions to comments
- Search recipes by name or keywords

---

## 🧠 State Management

- Implemented **global state management using Redux Toolkit**
- Managed application state for:
  - User authentication
  - Recipes data
  - Comments and reactions
- Used Redux slices and async actions for scalable and predictable state updates
- Reduced prop drilling and improved maintainability

---

## 🖼️ Screenshots

### Home / Recipe List

![Home](screenshots/home.png)

### Recipe Details

![Recipe Details](screenshots/recipe-details.png)

### Create New Recipe

![Add Recipe](screenshots/add-recipe.png)

### Image Upload for Recipes

![Upload Recipe Image](screenshots/upload-image.png)

### Comments & Reactions

![Comments](screenshots/comments.png)

### Search Recipes

![Search](screenshots/search.png)

### Login

![Login](screenshots/login.png)

### Register

![Register](screenshots/register.png)

---

## 🛠️ Tech Stack

### Frontend

- React (Vite)
- Redux Toolkit (State Management)
- JavaScript
- HTML
- CSS

### Backend

- Node.js
- Express.js
- JWT (Token-based Authentication)

---

## ⚙️ Setup Instructions

### Backend

```bash
cd server
npm install
cp .env.example .env
npm run dev
```
