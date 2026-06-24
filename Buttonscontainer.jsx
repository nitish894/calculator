import styles from "./Buttonscontainer.module.css";

const Buttonscontainer = ({ onButtonClick }) => {
    const buttonNames= ["C","1","2","+","3","4","-","5","6","*","7","8","/","=","9","0","."];
  return (
    <div className={styles.buttonscontainer}>
        {buttonNames.map(buttonNames=>(
          //anonomous function can be returned the button text to the onButtonClick function in the app component... 
          // and then we can log that button text in the console...
          <button className={styles.button}onClick={()=>onButtonClick(buttonNames)}>
            {buttonNames}
          </button>
        ))}
    </div>
  );
};

export default Buttonscontainer;