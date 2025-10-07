// API functions for React Query
export const fetchPosts = async (topic = "react") => {
  const response = await fetch(`/api/posts?topic=${topic}`);
  if (!response.ok) {
    throw new Error("Failed to fetch posts");
  }
  return response.json();
};

export const fetchPost = async (id) => {
  const response = await fetch(`/api/posts/${id}`);
  if (!response.ok) {
    throw new Error("Failed to fetch post");
  }
  return response.json();
};

// Query keys for consistent caching
export const queryKeys = {
  posts: (topic) => ["posts", topic],
  post: (id) => ["post", id],
};
