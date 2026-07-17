import style from './Navigations.module.css';

const Navigations = (props) => {
  return <ul className={style.Navigations}>
    {props.children}
  </ul>
}

export default Navigations;