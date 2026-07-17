import React from 'react';

import style from './Toggler.module.css';

const Toggler = (props) => {
  return (
    <div className={style.toggler} onClick={props.toggleHandler}>
      <div className={style.line}></div>
      <div className={style.line}></div>
      <div className={style.line}></div>
    </div>
  );
}

export default Toggler;
