function Navbar() {
  return (
    <nav className="navbar">
      <div className="navbar-logo">
        <span className="logo-icon">R</span>
        <span className="logo-text">RE:Search</span>
      </div>

      <div className="navbar-links">
        <a href="/">Home</a>
        <a href="#about">About</a>
      </div>
    </nav>
  );
}

export default Navbar;
