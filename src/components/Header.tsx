import { NavLink } from "react-router-dom";

export default function Header() {
  const linkStyle = ({ isActive }: { isActive: boolean }) => ({
    margin: "0 10px",
    padding: "5px 10px",
    textDecoration: "none",
    color: isActive ? "white" : "black",
    backgroundColor: isActive ? "red" : "transparent",
    borderRadius: "4px",
    fontWeight: "bold",
  });

  return (
    <nav style={{ marginBottom: "20px" }}>
      <NavLink to="/" style={linkStyle} end>
        Home
      </NavLink>
      <NavLink to="/product" style={linkStyle}>
        Product
      </NavLink>
      <NavLink to="/contact" style={linkStyle}>
        Contact
      </NavLink>
    </nav>
  );
}
