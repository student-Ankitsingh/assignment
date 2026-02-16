import { useNavigate } from "react-router-dom";

export default function Navbar() {
  const navigate = useNavigate();

  const logout = () => {
    localStorage.removeItem("token");
    navigate("/");
  };

  return (
    <div className="bg-blue-600 text-white px-6 py-4 flex justify-between items-center">
      <h1 className="text-lg font-bold">Task Dashboard</h1>
      <button
        onClick={logout}
        className="bg-red-500 text-white-600 px-4 py-1 rounded hover:bg-white text-black"
      >
        Logout
      </button>
    </div>
  );
}