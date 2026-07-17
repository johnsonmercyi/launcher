import React, { useEffect, useState } from 'react';

import style from './Connector.module.css';
import ConnectionDial from '../UI/ConnectionDial/ConnectionDial';
import * as util from '../../util/util';
import ConnectionDetails from '../UI/ConnectionDetails/ConnectionDetails';

const Connector = ({ mode, accessibility, schoolId, classes = [], ...props }) => {

  const [isConnected, setIsConnected] = useState(false);
  const [connect, setConnect] = useState(false);
  const [connectionProps, setConnectionProps] = useState({});

  const textRef = React.useRef(null);
  const detailRef = React.useRef(null);
  const loaderRef = React.useRef(null);
  const imageRef = React.useRef(null);
  const containerRef = React.useRef(null);
  const conPropRef1 = React.useRef(null);
  const conPropRef2 = React.useRef(null);
  const conPropRef3 = React.useRef(null);

  useEffect(() => {
    setDefaults();
  }, []);


  const setDefaults = () => {
    util.setElementStyle(loaderRef.current, "border-top-color", "#9a8c98"); 
  }

  const isConnectedHandler = (isConnected) => {
    setIsConnected(isConnected);
    if (isConnected) {
      // util.animate(textRef.current, 0, 200, 1, "ease-in-out", [
      //   { top: "0" },
      //   { top: "-5rem" }
      // ], () => {
      //   textRef.current.innerHTML = "Connected";
      //   util.animate(textRef.current, 0, 200, 1, "ease-in-out", [
      //     { top: "0", color: "#06d6a0" }
      //   ], () => {
      //   });
      // });
    } else {
      setConnect(false);
      util.animate(loaderRef.current, 0, 50, 1, "ease-in-out", [
        { borderColor: "#9a8c98", boxShadow: "none" }
      ], () => {
        util.animate(loaderRef.current, 0, 50, 1, "ease-in-out", [
          { transform: "none" }
        ]);
      });
    }
  }


  const dialConnectionHandler = () => {
    setConnect(true);//triggers connect dial
  }

  const disConnectionHandler = () => {
    setConnect(false);//triggers connect dial
  }

  const initConnectionProps = (props) => {
    setConnectionProps({ host: props.host, port: props.port, mode: props.mode, accessibility: props.accessibility })
  }

  return (
    <section className={[style.connector, classes.join(",")].join(" ")} ref={containerRef}>
      <ConnectionDial
        schoolId={schoolId}
        mode={mode}
        accessibility={accessibility}
        isConnectedHandler={isConnectedHandler}
        connect={connect}
        refs={{ loaderRef: loaderRef, imageRef: imageRef }}
        connectionHandler={dialConnectionHandler}
        disconnectionHandler={disConnectionHandler}
        initConnectionProps={initConnectionProps} />

      <ConnectionDetails
        isConnected={isConnected}
        connect={connect}
        refs={{
          detailRef: detailRef,
          textRef: textRef,
          conPropRef1: conPropRef1,
          conPropRef2: conPropRef2,
          conPropRef3: conPropRef3
        }}
        connectionProps={connectionProps} />
    </section>
  );
}

export default Connector;
