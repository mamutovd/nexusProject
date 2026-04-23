# Nexus — Social Network

A modern social network built with React. Share posts, interact with the community, and manage your profile.

## 🚀 Getting Started

### Prerequisites
- Node.js (v18+)
- npm

### Installation

```bash
# Clone the repository
git clone https://github.com/your-username/nexus.git

# Navigate to project folder
cd nexus

# Install dependencies
npm install

# Start development server
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

## ✨ Features

### Auth
- Register and login with any credentials
- Login as `admin` for admin privileges
- Persistent session via localStorage

### Posts
- Create, edit, delete posts
- Make posts private 🔒 or public 🌐
- Like posts ♥
- Save posts to favorites ★
- Comment on posts

### Feed
- Browse 34 random posts
- Search by title or content
- Sort by title or ID
- Filter by All / Mine
- Refresh feed for new posts

### Profile & Dashboard
- View your posts and saved posts
- See your stats (posts, saved, liked)
- Personal dashboard

### UI/UX
- Light and dark theme 🌙
- Skeleton loading animation
- Toast notifications
- Delete confirmation modal
- Burger menu on mobile
- Fully responsive design

## 🛡️ Admin Role

Login with username `admin` to get admin privileges:
- Delete any post
- Edit any post
- Admin crown 👑 displayed on profile

## 📁 Project Structure
src/
├── api/
│   └── api.js
├── components/
│   ├── Comments.jsx
│   ├── ConfirmModal.jsx
│   ├── EmptyState.jsx
│   ├── ErrorState.jsx
│   ├── LoadingState.jsx
│   ├── Navbar.jsx
│   ├── PostCard.jsx
│   ├── ProtectedRoute.jsx
│   └── SkeletonCard.jsx
├── context/
│   ├── AuthContext.jsx
│   ├── FavoritesContext.jsx
│   ├── LikesContext.jsx
│   ├── PostsContext.jsx
│   └── ToastContext.jsx
├── hooks/
│   └── useTheme.js
├── pages/
│   ├── CreatePost.jsx
│   ├── Dashboard.jsx
│   ├── Details.jsx
│   ├── EditPost.jsx
│   ├── Favorites.jsx
│   ├── Home.jsx
│   ├── List.jsx
│   ├── Login.jsx
│   ├── NotFound.jsx
│   ├── Profile.jsx
│   └── Register.jsx
└── utils/
└── timeAgo.js

## 🛠️ Built With

- [React 18](https://react.dev/)
- [React Router v6](https://reactrouter.com/)
- [Vite](https://vitejs.dev/)
- [JSONPlaceholder API](https://jsonplaceholder.typicode.com/)

## 📱 Responsive Design

| Device | Breakpoint |
|--------|-----------|
| Large Desktop | 1440px+ |
| Desktop | 1200px |
| Laptop | 992px |
| Tablet | 768px |
| Mobile | 480px |
| Small Mobile | 360px |