// src/queries/postsQueries.js
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { API } from "@/api/api";
import { useAuthStore } from "@/store/authStore";

// Get posts
export const usePosts = () =>
  useQuery({
    queryKey: ["posts"],
    queryFn: async () => {
      const res = await API.get("/posts");
      return res.data;
    },
  });

// Create post
export const useCreatePost = () => {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (data) => {
      const res = await API.post("/posts", data);
      return res.data;
    },
    onSuccess: () => qc.invalidateQueries(["posts"]),
  });
};

// Edit post
export const useEditPost = () => {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async ({ id, ...data }) => {
      const res = await API.put(`/posts/${id}`, data);
      return res.data;
    },
    onSuccess: () => qc.invalidateQueries(["posts"]),
  });
};

// Delete post
export const useDeletePost = () => {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (id) => {
      const res = await API.delete(`/posts/${id}`);
      return res.data;
    },
    onSuccess: () => qc.invalidateQueries(["posts"]),
  });
};
