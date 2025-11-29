// src/pages/EditPost.jsx
import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { API } from "@/api/api";
import { useEditPost } from "@/queries/postsQueries";

const EditPost = () => {
  const { id } = useParams();
  const [title, setTitle] = useState("");
  const [body, setBody] = useState("");
  const editPost = useEditPost();
  const navigate = useNavigate();

  useEffect(() => {
    API.get(`/posts/${id}`).then((res) => {
      setTitle(res.data.title || "");
      setBody(res.data.body || "");
    }).catch(()=>{ /* handle error */ });
  }, [id]);

  const submit = (e) => {
    e.preventDefault();
    editPost.mutate({ id, title, body }, { onSuccess: () => navigate("/posts") });
  };


  return (
    <form onSubmit={submit} className="max-w-md mx-auto mt-8 p-6 bg-white rounded shadow">
      <input value={title} onChange={(e)=>setTitle(e.target.value)} className="w-ful border p-2 mb-3" />
      <textarea value={body} onChange={(e)=>setBody(e.target.value)} className="w-full border p-2 mb-3" />
      <button className="bg-blue-500 text-white px-4 py-2 rounded">Save</button>
    </form>
  );
};

export default EditPost;
