import logo from "../assets/images/laxi-logo.png";
import { pageLinks, socialLinks } from "../data";
import SocialLinks from "./SocialLinks";
import NavLinks from "./NavLinks";

const Navbar = () => {
  return (
    <nav className="navbar">
      <div className="nav-center">
        <div className="nav-header">
          <img src={logo} className="nav-logo" alt="Laxi Logo" />
          <button type="button" className="nav-toggle" id="nav-toggle">
            <i className="fas fa-bars"></i>
          </button>
        </div>
        <ul className="nav-links" id="nav-links">
          {pageLinks.map((link) => {
            return <NavLinks key={link.id} {...link} childClass={"nav-link"} />;
          })}
        </ul>

        <ul className="nav-icons">
          {socialLinks.map((socialLink) => {
            return (
              <SocialLinks
                key={socialLink.id}
                {...socialLink}
                childClass={"nav-icon"}
              />
            );
          })}
        </ul>
      </div>
    </nav>
  );
};

export default Navbar;
