import React, { useEffect, useRef } from 'react';

import style from './Text.module.css';
import * as util from '../../../util/util';

const Text = ({ isConnected, connect, ...props}) => {
  const textRef = useRef(null);
  useEffect(()=> {
    if (connect) {
      
      textRef.current.innerHTML = "Starting server...";
      util.setElementStyle(textRef.current, "color", "#ffb4a2");

      if (isConnected) {
        // util.setElementStyle(textRef.current, "color", "#06d6a0");
        util.animate(textRef.current, 0, 200, 1, "ease-in-out", [
          { top: "0" },
          { top: "-5rem" }
        ], () => {
          textRef.current.innerHTML = "Server started";
          util.animate(textRef.current, 0, 200, 1, "ease-in-out", [
            { top: "0"}
          ], ()=> {
            util.setElementStyle(textRef.current, "color", "#06d6a0");
          }, 0);
        });
      }
    } else {
      textRef.current.innerHTML = "Server not started!";
      textRef.current.style.color = "gray";
    }
  }, [connect, isConnected]);
  return (
    <div 
      className={[style.text].join(" ")} 
      ref={textRef}>
      {props.children}
    </div>
  );
}

export default Text;
