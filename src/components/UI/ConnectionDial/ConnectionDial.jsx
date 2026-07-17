import React, { useEffect, useState } from 'react';

import style from './ConnectionDial.module.css';
import { ioIcons } from '../../../util/icons';
import * as util from '../../../util/util';

const ConnectionDial = ({ initConnectionProps, schoolId, mode, accessibility, refs, connect, image, loaderRef, isConnectedHandler, ...props }) => {
  const [isConnecting, setIsConnnecting] = useState(false);
  const [disconnect, setDisconnect] = useState(false);

  useEffect(() => {
    dialConnection();
  }, [connect]);

  

  const dialConnection = () => {
    console.log("Connect: ", connect);
    if (connect) {
      startDialing();
    } else {
      stopDialing();
    }
  }

  const handleClick = () => {
    console.log("Is connecting: ", isConnecting);
    if (!isConnecting) {
      setIsConnnecting(true);

      if (connect) {
        console.log("Disconnecting... ", connect);
        console.log("Is connecting: ", isConnecting);
        props.disconnectionHandler();
        // setDisconnect(true);
        // setIsConnnecting(false);
      } else {
        console.log("Dialing... ", connect);
        console.log("Is connecting: ", isConnecting);
        props.connectionHandler();
        // setIsConnnecting(false);
      }
    }
  };

  const startDialing = () => {
    util.animate(refs.loaderRef.current, 0, 500, 1, "ease-in-out", [
      {
        borderTopColor: "#2c2c52",
        borderColor: "#ffd60a",
        // boxShadow: "0 0 1rem #ffd60a, 0 0 2rem #ffd60a"
      }
    ], () => {
      util.animate(refs.loaderRef.current, 0, 2000, Infinity, "ease-in-out", [
        { transform: "rotate(360deg)" }
      ], () => {
        //try to connect to server here
        setTimeout(() => {
          startServer().then(resp => {
            if (resp.status) {
              util.animate(refs.loaderRef.current, 0, 300, 1, "ease-in-out", [
                { borderColor: "#06d6a0", boxShadow: "0 0 1rem #06d6a0, 0 0 2rem #06d6a0" }
              ], () => {
                util.animate(refs.loaderRef.current, 0, 50, 1, "ease-in-out", [
                  { transform: "none" }
                ]);
              });
            } else {
              if (isConnecting) setIsConnnecting(false);
              window.electron.ping(['show_error_dialog', resp.message]);
              // console.error("Error Message: ", resp.message);
              //Request for Show dialog in main.js
            }
          });
        }, 500);
      });
    });
  }

  const startServer = async () => {
    let response = null;
    let ipAddress = "127.0.0.1";
    if (mode === "Single user") {
      response = await window.electron.ping(['start_laravel', ipAddress]);
      // console.log(response);
      if (response.status) {
        isConnectedHandler(true);
        if (isConnecting) setIsConnnecting(false);
        initConnectionProps({
          host: ipAddress,
          port: "8001",
          mode: mode,
          accessibility: accessibility
        });
        //start browser....
        return startBrowser(ipAddress);

      } else {
        stopDialing();
        //return error
        return {
          status: false,
          message: "Laravel server couldn't start successfully."
        };
      }
    } else if (mode === "Virtual Hotspot") {
      response = await window.electron.ping('start_hotspot');
      // console.log("Hotspot", response);
      if (response.status) {
        if (response.response === "^C") {
          stopDialing();
          return {
            status: false,
            message: "User Canceled UAC prompt"
          }
        } else if (String(response.response).includes("The hosted network couldn't be started.") &&
          String(response.response).includes("The group or resource is not in the correct state to perform the requested operation")) {
          //hotspot could start - error
          stopDialing();
          return {
            status: false,
            message: "This PC does not meet the required specifications to run the Microsoft Virtual Hotspot."
          }
        } else {
          console.log("Accepted: ", response.response);
          //Hotspot started
          //Start php/laravel server: `php artisan serve`
          ipAddress = "192.168.90.1";
          response = await window.electron.ping(['start_laravel', ipAddress]);
          if (response.status) {
            isConnectedHandler(true);
            if (isConnecting) setIsConnnecting(false);
            initConnectionProps({
              host: ipAddress,
              port: "8001",
              mode: mode,
              accessibility: accessibility
            });
            //start browser....
            return startBrowser(ipAddress);

          } else {
            stopDialing();
            //return error
            return {
              status: false,
              message: "Laravel server couldn't start successfully."
            };
          }
          // response = await window.electron.ping('start_php');
        }
      } else {
        //hotspot could start - error
        stopDialing();
        return {
          status: false,
          message: response.response
        }
      }
    } else if (mode === "Mobile Hotspot") {
      response = await window.electron.ping('start_mobile_hotspot');
      // console.log("RETURN: ", response);
      if (response.status) {
        isConnectedHandler(true);
        if (isConnecting) setIsConnnecting(false);
        ipAddress = response.ipv4.ipAddress;
        initConnectionProps({
          host: ipAddress,
          port: "8001",
          mode: mode,
          accessibility: accessibility
        });

        //start browser....
        return startBrowser(ipAddress);
      } else {
        //hotspot could start - error
        stopDialing();
        return {
          status: false,
          message: response.message
        }
      }      
    }
  }

  async function startBrowser(ipAddress) {
    let response = await window.electron.ping(['start_browser', schoolId, ipAddress]);
    if (response.status) {
      return {
        status: response.status,
        message: ""
      };
    } else {
      return {
        status: false,
        message: "Browser couldn't start"
      };
    }
  }

  const stopDialing = async () => {
    console.log("Stopping server...");
    let response = await window.electron.ping('stop_laravel');
    if (response.status) {
      console.log("Response: ", response.status);
      isConnectedHandler(false);
      // setDisconnect(true);
      if (isConnecting) setIsConnnecting(false);
      initConnectionProps({
        host: "-",
        port: "-",
        mode: mode,
        accessibility: accessibility
      });
    } else {
      console.log("Response: ", response.status);
      return {
        status: response.status,
        message: response.response
      };
    }
  }

  return (
    <div className={style.connectionDial}>
      <span
        className={style.loader}
        ref={refs.loaderRef && refs.loaderRef}
        onClick={isConnecting ? null : handleClick}>
        {/* <span className={[style.edge, style.edgeLeft].join(" ")}></span>
        <span className={[style.edge, style.edgeRight].join(" ")}></span> */}
      </span>
      <span
        className={style.image}
        ref={refs.imageRef && refs.imageRef}
        onClick={isConnecting ? null : handleClick} >{image ? image : (<ioIcons.IoPower />)}</span>
    </div>
  );
}

export default ConnectionDial;
