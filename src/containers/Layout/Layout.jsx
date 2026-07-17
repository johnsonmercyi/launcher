import React, { useEffect, useLayoutEffect, useRef, useState } from "react";
import Viewport from "../Viewport/Viewport";
import Sidedraw from "../../components/UI/Sidedraw/Sidedraw";
import style from './Layout.module.css';
import { Route, Routes, Outlet } from "react-router-dom";
import SingleUser from "../../components/Pages/SingleUser/SingleUser";
import VirtualHotspot from "../../components/Pages/VirtualHotspot/VirtualHotspot";
import Title from "../../components/UI/Title/Title";
import FakeContentLoader from "../../components/UI/Loaders/FakeContentLoader/FakeContentLoader";
import MobileHotspot from "../../components/Pages/MobileHotspot/MobileHotspot";

const { Provider, Consumer } = React.createContext();


const Layout = (props) => {

  const shouldLoadApp = useRef(true);

  const [width, setWidth] = useState();
  const [height, setHeight] = useState();
  const [clientWidth, setClientWidth] = useState();
  const [clientHeight, setClientHeight] = useState();
  const [appDefaultDim, setAppDefaultDim] = useState();
  const [toggled, setToggled] = useState(false);
  const sideDrawRef = useRef(null);
  const [school, setSchool] = useState(null);
  const [connectionLock, setConnectionLock] = useState(false);

  const updateDimensions = () => {
    setClientWidth(document.documentElement.clientWidth);
    setClientHeight(document.documentElement.clientHeight);
    setWidth(window.innerWidth);
    setHeight(window.innerHeight);

    if (sideDrawRef.current) {
      const width = sideDrawRef.current.clientWidth;
      // Do something with the width if needed
    }
  }

  const fetchSchoolDetails = async () => {
    const response = await window.electron.ping('school');
    if (response.status) {
      setSchool(response.message[0]);
    } else {
      console.log("Error: ", response.message);
      setSchool(-1);
      //show error
      window.electron.ping(['show_error_dialog', response.message]);
    }
    
  }

  useLayoutEffect(() => {
    if (shouldLoadApp.current) {
      console.log("started!");
      shouldLoadApp.current = false;
      //fetch school details
      fetchSchoolDetails();
    }

    updateDimensions();//updates dimensions
    window.addEventListener('resize', updateDimensions); //registers window resize event listener

    return () => {
      // Code to run when the component unmounts (equivalent to componentWillUnmount)
      window.removeEventListener('resize', updateDimensions);
    };
  }, []);

  const sideMenuToggleHandler = () => {
    setToggled((toggled) => !toggled);
  }

  const setConnectionLockHandler = (isLocked) => {
    setConnectionLock(isLocked);
  }

  return (
    <Provider value={{
      width: width,
      height: height,
      clientWidth: clientWidth,
      clientHeight: clientHeight,
      appDefaultDim: setAppDefaultDim,
      toggleHandler: sideMenuToggleHandler,
      toggled: toggled,
      school: school,
      setConnectionLock: setConnectionLockHandler,
    }}>
      <div className={style.layout}>
        <header>
          <Sidedraw
            sideDrawRef={sideDrawRef}
            toggled={toggled}
            toggleHandler={sideMenuToggleHandler} />
        </header>

        <Viewport toggled={toggled}>
          {
            school || school === -1 ?
              <Title title={school ? school.name : ""} />
              : <FakeContentLoader />
          }

          <Routes>
            <Route index path="/" element={<SingleUser />} />
            <Route exact path="/vh" element={<VirtualHotspot />} />
            <Route exact path="/mh" element={<MobileHotspot />} />
          </Routes>
        </Viewport>

        <Outlet />
      </div>
    </Provider>
  );
}

export default Layout;
export { Consumer as AppContextConsumer };