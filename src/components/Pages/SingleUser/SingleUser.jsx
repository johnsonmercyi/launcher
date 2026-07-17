import style from './SingleUser.module.css';
import Connector from '../../Connector/Connector';
import { AppContextConsumer } from '../../../containers/Layout/Layout';

const SingleUser = (props) => {
  return (
    <AppContextConsumer>
      {
        context => {
          // console.log("CONTEXT: ", context);
          return <div className={style.singleUser}>
            {
              context.school !== -1 && context.school ? 
                <Connector mode={"Single user"} accessibility={"Local Only"} schoolId={context.school && context.school.id} /> : null
            }
            
          </div>
        }
      }
    </AppContextConsumer>
  );
}

export default SingleUser;
