// src/pages/CreatePost.jsx
import { useForm } from "react-hook-form";
import { useCreatePost } from "@/queries/postsQueries";
import { useNavigate } from "react-router-dom";

const CreatePost = () => {
  const { register, handleSubmit } = useForm();
  const createPost = useCreatePost();
  const navigate = useNavigate();

  const onSubmit = (data) => {
    createPost.mutate(data, {
      onSuccess: () => navigate("/posts"),
    });
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="max-w-md mx-auto mt-8 p-6 bg-white rounded shadow">
      <input {...register("title")} placeholder="Title" className="w-full border p-2 mb-3" />
      <textarea {...register("body")} placeholder="Body" className="w-full border p-2 mb-3" />
      <button className="bg-blue-500 text-white px-4 py-2 rounded">Create</button>
    </form>
  );
};

export default CreatePost;
