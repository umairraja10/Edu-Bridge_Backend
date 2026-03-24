import "./Footer.css";

function Footer() {
  return (
    <footer className="footer">

      <div className="footer-container">

        <div className="footer-left">
          <div className="logo">
            <i className="fa-solid fa-graduation-cap"></i> Edu-Vision
          </div>

          <p className="desc">
            Edu-Vision is a cloud-native learning platform for Agentic AI.
          </p>
        </div>

        <div className="footer-col">
          <h3>Company</h3>
          <ul>
            <li><a href="#">About Us</a></li>
            <li><a href="#">Programs</a></li>
            <li><a href="#">Courses</a></li>
          </ul>
        </div>

        <div className="footer-col">
          <h3>Support</h3>
          <ul>
            <li><a href="#">Contact</a></li>
            <li><a href="#">Privacy</a></li>
            <li><a href="#">FAQs</a></li>
          </ul>
        </div>

      </div>

      <p className="copyright">
        © 2026 Edu-Vision. All rights reserved.
      </p>

    </footer>
  );
}

export default Footer;