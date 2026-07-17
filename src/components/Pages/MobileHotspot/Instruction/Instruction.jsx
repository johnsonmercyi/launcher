import React, { useState } from 'react';

import style from './Instruction.module.css';
import ripple from '../../../../util/ripple.module.css';
import Step from '../../../UI/Step/Step';

const Instruction = ({ clickHandler, ...props }) => {
  const customStyle = {
    display: "flex",
    flexDirection: "row",
    alignItems: "center"
  };

  return (
    <div className={style.instruction}>
      <Step title={"Create Hotspot"}>
        <span style={{ textAlign: "left" }}>Create a hotspot on your smartphone device.</span>
        <div style={customStyle}>
          <span style={{ textAlign: "left" }}>Go to: <span style={{ textDecoration: "underline", color: "#06d6a0" }}>Settings</span> > <span style={{ textDecoration: "underline", color: "#06d6a0" }}>Network and Internet</span> > <span style={{ textDecoration: "underline", color: "#06d6a0" }}>Hotspot and tethering</span></span>
        </div>
      </Step>

      <Step title={"Connect PC"}>
        <div style={customStyle}>
          <span style={{ textAlign: "left" }}>Ensure to switch off <span style={{ color: "#06d6a0", fontWeight: "400" }}>Airplane Mode </span> <span>and toggle on the <span style={{ color: "#06d6a0", fontWeight: "400" }}>Wifi</span> Switch on your <span style={{ color: "#06d6a0", fontWeight: "400" }}>PC</span>.</span></span>

        </div>

        <div style={customStyle}>
          <span style={{ textAlign: "left" }}> Now connect your <span style={{ color: "#06d6a0", fontWeight: "400" }}>PC</span> to the created <span style={{ color: "#06d6a0", fontWeight: "400" }}>hotspot</span>.</span>
        </div>
      </Step>

      <Step title={"You're set?"}>
        <div style={customStyle}>
          <span style={{ textAlign: "left" }}>If you have successfully established a connection between your <span style={{ color: "#06d6a0", fontWeight: "400" }}>PC</span> and <span style={{ color: "#06d6a0", fontWeight: "400" }}>Smartphone</span> device, then you're set!😃</span>
        </div>

        <div style={customStyle}>
          <span style={{ paddingTop: "1rem" }}>Please click <span style={{ color: "#06d6a0", fontWeight: "400" }}>Ok</span> to proceed.</span>
        </div>
      </Step>

      <div className={style.buttonWrapper}>
        <div
          className={[style.button, ripple.ripple, ripple.darkWaves].join(" ")}
          onClick={clickHandler}>
          Ok
        </div>
      </div>
    </div>
  );
}

export default Instruction;
