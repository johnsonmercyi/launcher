import React, { useEffect } from 'react';
import * as util from "../../../util/util";

import style from './Property.module.css';

const Property = ({ prop, isConnected, connect, value, classes = [], ...props }) => {
  const propRef = React.useRef(null);

  useEffect(()=> {
    if (connect) {
      util.setElementStyle(propRef.current, "border-color", "orange");
      if (isConnected) {
        util.setElementStyle(propRef.current, "border-color", "#06d6a0");
      }
    } else {
      util.setElementStyle(propRef.current, "border-color", "#868686");
    }
  }, [connect, isConnected]);

  return (
    <div
      className={[style.property, classes.join(",")].join(" ")}
      ref={propRef} style={{ borderColor: (connect) ? "orange" : isConnected ? "#06d6a0" : "#868686"}}>
      <span className={style.prop}>{prop && prop}</span>
      <span className={style.value}>{value && value}</span>
    </div>
  );
}

export default Property;
