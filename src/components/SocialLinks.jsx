const SocialLinks = ({ href, icon, childClass }) => {
  return (
    <li>
      <a href={href} target="_blank" className={childClass} rel="noreferrer">
        <i className={icon}></i>
      </a>
    </li>
  );
};

export default SocialLinks;
