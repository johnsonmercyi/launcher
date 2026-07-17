import style from './Title.module.css';

const Title = (props) => {
  return <span className={style.title}>{props.title}</span>
}
export default Title;