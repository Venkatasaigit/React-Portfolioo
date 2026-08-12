import { Link } from "react-router-dom";
import { useContext } from "react";
import { AuthContext } from "../context/AuthContext";
import { FaUserCircle } from "react-icons/fa";
import { toast } from "react-toastify";

function Navbar() {
  const { user, logout } = useContext(AuthContext);

  const handleToast = () => {
    toast.success("Welcome to TechSoft!");
  };

  return (
    <nav>
      <h2>TechSoft</h2>

      <ul>
        <li>
          <Link to="/">Home</Link>
        </li>

        <li>
          <Link to="/about">About</Link>
        </li>

        <li>
          <Link to="/services">Services</Link>
        </li>

        <li>
          <Link to="/contact">Contact</Link>
        </li>

        {user && (
          <li>
            <Link to="/dashboard">Dashboard</Link>
          </li>
        )}

        {user ? (
          <li>
            <button onClick={logout}>Logout</button>
          </li>
        ) : (
          <>
            <li>
              <Link to="/login">Login</Link>
            </li>

            <li>
              <Link to="/signup">Signup</Link>
            </li>
          </>
        )}
      </ul>

      <FaUserCircle onClick={handleToast} />
    </nav>
  );
}

export default Navbar;