import { useNavigate } from "react-router";
import styles from "./navbar.module.css";

const Navbar = () => {
  const navigate = useNavigate();
  const currentUser = localStorage.getItem("currentUser");

  const handleLogout = () => {
    localStorage.removeItem("currentUser");
    navigate("/login");
    alert("Logged out successfully");
  };

  return (
    <nav className={styles.navContainer}>
      <ul>
        <li>Club Memberships</li>
        {currentUser && (
          <li>
            <button onClick={handleLogout}>Logout</button>
          </li>
        )}
      </ul>
    </nav>
  );
};

export default Navbar;
