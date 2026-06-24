
import styles from './Display.module.css';
// we can receive the value as props in the display component 
// and then we can set the value of the input field to the value that we received as props...
const Display=({displayValue})=>{
  // we can set the value of the input field to the value that we received as props...
  return  <input className={styles.display} type="text" value={displayValue} readOnly/>
};
export default Display;