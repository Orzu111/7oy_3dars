// src/components/Navbar.jsx
import { useNavigate } from "react-router-dom";
import { useAuthStore } from "@/store/authStore";

const Navbar = () => {
  const navigate = useNavigate();
  const { user, logout } = useAuthStore();

  return (
    <div className="flex items-center justify-between px-6 py-3 bg-gray-900 text-white">
      <h1 className="text-lg font-bold cursor-pointer" onClick={() => navigate("/posts")}>
        CRUD App
      </h1>

      <div>
        {user ? (
          <div className="flex items-center gap-3">
            <span>{user.username}</span>
            <button
              onClick={() => {
                logout();
                navigate("/login");
              }}
              className="bg-red-500 px-3 py-1 rounded"
            >
              Logout
            </button>
          </div>
        ) : (
          <button onClick={() => navigate("/login")} className="bg-blue-500 px-3 py-1 rounded">
            Login
          </button>
        )}
      </div>
    </div>
  );
};

export default Navbar;
