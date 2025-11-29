// src/pages/PostsPage.jsx
import { usePosts } from "@/queries/postsQueries";
import { useNavigate } from "react-router-dom";
import { useAuthStore } from "@/store/authStore";

const PostsPage = () => {
  const { data, isLoading } = usePosts();
  const navigate = useNavigate();
  const user = useAuthStore((s) => s.user);

  if (isLoading) return <p className="p-4">Loading...</p>;

  return (
    <div className="p-5">
      <div className="flex justify-between items-center mb-4">
        <h1 className="text-2xl font-bold">Posts</h1>
        {user && <button onClick={() => navigate("/posts/create")} className="bg-green-500 text-white px-3 py-1 rounded">Create</button>}
      </div>

      <div className="space-y-4">
        {data?.map((post) => (
          <div key={post.id} className="border p-4 rounded">
            <h3 className="font-semibold">{post.title}</h3>
            <p>{post.body}</p>
            {user && (
              <div className="mt-2 space-x-2">
                <button onClick={() => navigate(`/posts/edit/${post.id}`)} className="bg-blue-500 text-white px-2 py-1 rounded">Edit</button>
                <button className="bg-red-500 text-white px-2 py-1 rounded">Delete</button>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

export default PostsPage;
