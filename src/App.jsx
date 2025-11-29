// src/App.jsx
import { Routes, Route } from "react-router-dom";
import Layout from "@/layout/Layout";
import PostsPage from "@/pages/PostsPage";
import CreatePost from "@/pages/CreatePost";
import EditPost from "@/pages/EditPost";
import Login from "@/pages/Login";
import Register from "@/pages/Register";
import ProtectedRoute from "@/components/ProtectedRoute";

function App() {
  return (
    <Layout>
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />

        <Route path="/posts" element={<ProtectedRoute><PostsPage /></ProtectedRoute>} />
        <Route path="/posts/create" element={<ProtectedRoute><CreatePost /></ProtectedRoute>} />
        <Route path="/posts/edit/:id" element={<ProtectedRoute><EditPost /></ProtectedRoute>} />

        <Route path="*" element={<div className="p-8">Page not found</div>} />
      </Routes>
    </Layout>
  );
}

export default App;
