import LogoutButton from "./LogoutButton";

function Navbar() {
  const name = localStorage.getItem("name");
  const role = localStorage.getItem("role");

  return (
    <div className="navbar">
      <div className="brand">Meal Management</div>

      <div className="user">
        <span>{name}</span>
        <span className="badge green">{role}</span>
        <LogoutButton />
      </div>
    </div>
  );
}

export default Navbar;