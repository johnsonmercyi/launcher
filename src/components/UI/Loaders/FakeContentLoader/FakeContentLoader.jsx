import React from 'react';

import style from './FakeContentLoader.module.css';

const FakeContentLoader = (props) => {
  return (
    <div className={style.fakeContentLoader}>
      <div className={style.fake1}></div>
      <div className={style.fake2}></div>
    </div>
  );
}

export default FakeContentLoader;
