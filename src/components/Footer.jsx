import React from "react";
import { pageLinks, socialLinks } from "../data";
import SocialLinks from "./SocialLinks";
import NavLinks from "./NavLinks";

const Footer = () => {
  return (
    <footer className="section footer">
      <ul className="footer-links">
        {pageLinks.map((link) => {
          return (
            <NavLinks key={link.id} {...link} childClass={"footer-link"} />
          );
        })}
      </ul>
      <ul className="footer-icons">
        {socialLinks.map((socialLink) => {
          const { id, href, icon } = socialLink;
          return (
            <SocialLinks
              key={socialLink.id}
              {...socialLink}
              childClass={"footer-icon"}
            />
          );
        })}
      </ul>
      <p className="copyright">
        copyright &copy; Laxi travel tours company
        <span id="date">{new Date().getFullYear()}</span> all rights reserved
      </p>
    </footer>
  );
};

export default Footer;
