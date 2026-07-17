import { Link } from 'react-router-dom';
import style from './Navigation.module.css';
import { useState } from 'react';

const Navigation = ({ extraClass, label, image, link, toggled, isActive }) => {
  const [isClicked, setIsClicked] = useState(false);

  const handleClick = () => {
    setIsClicked(true);
  };

  const linkStyle = {
    textDecoration: "none",
    height: "100%",
    width: "100%",
    // color: "white",
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center"
  }

  let component = null;

  if (toggled) {
    component = <span className={style.label}>{label && label}</span>;
  }

  return (<li
    className={[style.navigation, extraClass && extraClass, isActive && style.active].join(" ")}>
    <Link to={link && link} style={linkStyle} onClick={handleClick}>
      <span className={style.image}>{image && image}</span>
      {component}
    </Link>
  </li>);

}

export default Navigation;