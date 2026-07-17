import React from 'react';

import style from './VirtualHotspot.module.css';
import { AppContextConsumer } from '../../../containers/Layout/Layout';
import Connector from '../../Connector/Connector';

const MultipleUser = (props) => {
  return (
    <AppContextConsumer>
      {
        context => {
          // console.log("CONTEXT: ", context);
          return <div className={style.virtualHotspot}>
            {
              context.school !== -1 && context.school ?
                <Connector mode={"Virtual Hotspot"} accessibility={"Networked"} schoolId={context.school && context.school.id} /> : null
            }
          </div>
        }
      }
    </AppContextConsumer>
  );
}

export default MultipleUser;
