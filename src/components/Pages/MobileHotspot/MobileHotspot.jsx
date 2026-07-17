import React, { useEffect, useState } from 'react';

import style from './MobileHotspot.module.css';
import { AppContextConsumer } from '../../../containers/Layout/Layout';
import Connector from '../../Connector/Connector';
import Instruction from './Instruction/Instruction';

const MobileHotspot = (props) => {
  const [showIntructionPage, setShowIntructionPage] = useState(true);

  const okButtonHandler = () => {
    setShowIntructionPage(false);
  }
  
  return (
    <AppContextConsumer>
      {
        context => {
          console.log("CONTEXT: ", context);
          return <div className={style.mobileHotspot}>
            {
              showIntructionPage ?
                <Instruction clickHandler={okButtonHandler}/>:
                context.school !== -1 && context.school ?
                <Connector mode={"Mobile Hotspot"} accessibility={"Networked"} schoolId={context.school && context.school.id} /> : null
            }
          </div>
        }
      }
    </AppContextConsumer>
  );
}

export default MobileHotspot;
