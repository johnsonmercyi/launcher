import { AppContextConsumer } from '../Layout/Layout';
import style from './Viewport.module.css';

const Viewport = (props) => {
  return <AppContextConsumer>
    {
      context => {
        // console.log("WIDTH: ", props.sideDrawWidth);
        const extraStyle = {
          width: props.toggled ? `calc(100% - ${256}px)` : '100%',
          marginLeft: context.toggled ? "14rem" : "3rem"
        };

        return (
          <main className={style.viewport} style={extraStyle}>
            {props.children && props.children}
          </main>
        );
      }
    }
  </AppContextConsumer>
}

export default Viewport;