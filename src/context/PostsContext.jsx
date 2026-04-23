import { createContext, useContext, useState } from "react";

const PostsContext = createContext(null);

export function PostsProvider({ children }) {
  const [localPosts, setLocalPosts] = useState([]);

  const createPost = (data) => {
    const newPost = {
      ...data,
      id: `local-${Date.now()}`,
      userId: 1,
      createdAt: new Date().toISOString(),
      isLocal: true,
      isPrivate: false,
    };
    setLocalPosts((prev) => [newPost, ...prev]);
    return newPost;
  };

  const updatePost = (id, data) => {
    setLocalPosts((prev) =>
      prev.map((p) => (p.id === id ? { ...p, ...data } : p))
    );
  };

  const deletePost = (id) => {
    setLocalPosts((prev) => prev.filter((p) => p.id !== id));
  };

  const togglePrivate = (id) => {
    setLocalPosts((prev) =>
      prev.map((p) => (p.id === id ? { ...p, isPrivate: !p.isPrivate } : p))
    );
  };

  return (
    <PostsContext.Provider value={{ localPosts, createPost, updatePost, deletePost, togglePrivate }}>
      {children}
    </PostsContext.Provider>
  );
}

export function usePosts() {
  return useContext(PostsContext);
}