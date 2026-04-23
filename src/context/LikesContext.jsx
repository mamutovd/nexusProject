import { createContext, useContext, useState } from "react";

const LikesContext = createContext(null);

export function LikesProvider({ children }) {
  const [likes, setLikes] = useState({});

  const toggleLike = (postId) => {
    setLikes((prev) => ({
      ...prev,
      [postId]: !prev[postId],
    }));
  };

  const isLiked = (postId) => !!likes[postId];

  const getLikeCount = (postId) => {
    const base = typeof postId === "number" ? (postId * 7) % 50 + 1 : 0;
    return isLiked(postId) ? base + 1 : base;
  };

  return (
    <LikesContext.Provider value={{ toggleLike, isLiked, getLikeCount }}>
      {children}
    </LikesContext.Provider>
  );
}

export function useLikes() {
  return useContext(LikesContext);
}