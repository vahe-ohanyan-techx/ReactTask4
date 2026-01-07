import { Link, useNavigate } from "react-router-dom";
import { LogOut, Home, FileText } from "lucide-react";

const Header = () => {
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem("user"));

  if (!user) return null;

  const handleLogout = () => {
    localStorage.removeItem("user");
    navigate("/"); // This needs to be uncommented and working
  };

  return (
    <header className="flex text-white ">
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        <nav className="flex items-center gap-6">
          <Link
            to={`/user/${user.id}`}
            className="flex items-center gap-2 text-black px-3 py-2 rounded-lg transition"
          >
           
            Dashboard
          </Link>
          <Link
            to="/write"
            className="flex items-center gap-2 text-black px-10 py-2 rounded-lg transition"
          >
            Write Article
          </Link>
        </nav>

        <button
          onClick={handleLogout}
          className="flex items-center gap-2 bg-red-500 hover:bg-red-600 px-4 py-2 rounded-lg transition"
        >
          <LogOut size={20} />
          Logout
        </button>
      </div>
    </header>
  );
};

export default Header;