import React, { useEffect } from 'react';

import style from './ConnectionDetails.module.css';
import Text from '../Text/Text';
import Property from '../Property/Property';
import * as util from '../../../util/util';

const ConnectionDetails = ({ connectionProps, isConnected, connect, refs = {
  detailRef: null, textRef: null, conPropRef1: null, conPropRef2: null, conPropRef3: null
}, ...props }) => {

  const propRef = [refs.conPropRef1, refs.conPropRef2, refs.conPropRef3];

  // console.log(propRef);

  useEffect(() => {
    dialConnection();
  }, [connect, isConnected]);

  const dialConnection = () => {
    if (connect) {
      // startDialing();
    } else {
      // stopDialing();
    }
  }

  const startDialing = () => {
    util.animate(refs.textRef.current, 0, 200, 1, "ease-in-out", [
      { top: "0" },
      { top: "-5rem" }
    ], () => {
      refs.textRef.current.innerHTML = "Dialing Connection...";
      util.animate(refs.textRef.current, 0, 200, 1, "ease-in-out", [
        {
          top: "0",
          color: "#ffb4a2",
        }
      ], () => {

      });
    });
  }

  const stopDialing = () => {
    util.animate(refs.textRef.current, 0, 200, 1, "ease-in-out", [
      { top: "0" },
      { top: "-5rem" }
    ], () => {
      refs.textRef.current.innerHTML = "Not Connected!";
      util.animate(refs.textRef.current, 0, 200, 1, "ease-in-out", [
        {
          top: "0",
          color: "gray",
        }
      ], () => {
      });
    });
  }

  return (
    <div className={style.connectionDetails}>
      <Text
        connect={connect}
        isConnected={isConnected}
        // customStyle={{
        //   color: isConnected ? "#06d6a0" : "gray"
        // }}
        refProp={refs.textRef}
        // classes={[style.connectionText]}
        >
        Not Connected!
      </Text>

      <div className={style.domainProps} ref={refs.detailRef}>
        {
          Object.keys(connectionProps).map((key, i) => {
            return <Property
              connect={connect}
              isConnected={isConnected}
              propRef={propRef[i]}
              key={key + "_" + i}
              prop={key ? String(key).substring(0, 1).toUpperCase() + String(key).substring(1, String(key).length) : "-"}
              value={connectionProps[key] ? connectionProps[key] : "-"} />
          })
        }
      </div>
    </div>
  );
}

export default ConnectionDetails;
