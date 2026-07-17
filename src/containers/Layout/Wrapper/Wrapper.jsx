import React from 'react';

import style from './Wrapper.module.css';

const Wrapper = ({classes=[], ...props}) => {
  return (
    <div className={[style.wrapper, classes.join(",")].join(" ")}>
      {props.children && props.children}
    </div>
  );
}

export default Wrapper;
