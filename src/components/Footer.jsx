import { FaFacebook, FaTwitter, FaInstagram, FaLinkedin } from "react-icons/fa";
function Footer() {
  return (
    <footer className="footer">
        <p>© 2026 TechSoft. All Rights Reserved.</p>
        <div className="social-icons">
            <FaFacebook />
            <FaTwitter />
            <FaInstagram />
            <FaLinkedin />
        </div>
    </footer>
  );
}
export default Footer;