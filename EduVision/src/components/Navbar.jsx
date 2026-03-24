function Navbar() {
  return (
    <nav className="navbar">
      <div className="logo">
        <i className="fa-solid fa-graduation-cap"></i> Edu-Vision
      </div>

      <ul>
        <li><a href="/">Home</a></li>
        {/* <li><a href="#">Programs</a></li>
        <li><a href="#">Courses</a></li>
        <li><a href="#">Contact</a></li> */}
        <li><a href="/data">View Messages</a></li>
      </ul>
    </nav>
  );
}

export default Navbar;