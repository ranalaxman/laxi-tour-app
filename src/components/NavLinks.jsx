import React from "react";

function NavLinks({ href, text, childClass }) {
  return (
    <li>
      <a href={href} className={childClass}>
        {text}
      </a>
    </li>
  );
}

export default NavLinks;
