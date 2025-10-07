import { useQuery } from "@tanstack/react-query";
import { fetchPosts, fetchPost, queryKeys } from "../lib/api";

// Custom hook for fetching posts by topic
export const usePosts = (topic = "react") => {
  return useQuery({
    queryKey: queryKeys.posts(topic),
    queryFn: () => fetchPosts(topic),
  });
};

// Custom hook for fetching a single post
export const usePost = (id) => {
  return useQuery({
    queryKey: queryKeys.post(id),
    queryFn: () => fetchPost(id),
    enabled: !!id, // Only run query if id exists
  });
};
