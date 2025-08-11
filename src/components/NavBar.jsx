import "./navBar.css";
const NavBar = () => {
  return (
    <nav className="navbar">
      <h1>To do list</h1>
      <ul>
        <li>
          <a>Home</a>
        </li>
        <li>
          <a>About</a>
        </li>
        <li>
          <a>Cerrar sesion</a>
        </li>
      </ul>
    </nav>
  );
};
export default NavBar;
