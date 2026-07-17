import React from 'react';

import style from './Step.module.css';

const Step = ({title, ...props}) => {
  return (
    <div className={style.step}>
      <div className={style.title}>
        { title }
      </div>
      <div className={style.content}>{props.children}</div>
    </div>
  );
}

export default Step;
