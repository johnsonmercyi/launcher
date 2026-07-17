import Navigation from "./Navigations/Navigation/Navigation";
import Navigations from "./Navigations/Navigations";
import style from "./Sidedraw.module.css";
import { mdIcons } from "../../../util/icons";
import Toggler from "./Toggler/Toggler";
import { useLocation } from "react-router-dom";

const Sidedraw = (props) => {
  // Use React Router's useLocation to get the current location
  const location = useLocation();

  const width = props.toggled ? "14rem" : "3rem";
  
  return <div className={style.sidedraw} ref={props.sideDrawRef} style={{width: width}}>
    <div className={style.togglerContainer} style={{
      justifyContent: props.toggled ? "flex-end" : "center"
    }}>
      <Toggler toggleHandler={props.toggleHandler}/>
    </div>
    <Navigations>
      <Navigation
        toggled={props.toggled}
        extraClass={"single-user"}
        image={<mdIcons.MdLaptopChromebook />}
        label={"Single User"}
        link={"/"}
        isActive={location.pathname === '/'} />

      <Navigation
        toggled={props.toggled}
        extraClass={"single-user"}
        image={<mdIcons.MdOutlineWifiTethering />}
        label={"Ms Virtual Hotspot"}
        link={"/vh"}
        isActive={location.pathname === '/vh'} />

      <Navigation
        toggled={props.toggled}
        extraClass={"single-user"}
        image={<mdIcons.MdOutlineWifi />}
        label={"Mobile Hotspot"}
        link={"/mh"}
        isActive={location.pathname === '/mh'} />
    </Navigations>
  </div>
}

export default Sidedraw;