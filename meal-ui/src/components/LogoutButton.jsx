import { useNavigate } from "react-router-dom";

function LogoutButton() {
  const navigate = useNavigate();

  const handleLogout = () => {
    // Remove token and user info from the browser
    localStorage.clear();
    navigate("/");
  };

  return (
    <button className="outline" style={{ margin: 0 }} onClick={handleLogout}>
      Logout
    </button>
  );
}

export default LogoutButton;