
import Buttonscontainer from "./components/Buttonscontainer";
import Display from "./components/Display";
import styles from "./App.module.css";
import {useState} from "react";
function App(){
  // first of all we can set the use stete vlaue in our app components...
  // then after  // we can pass the calVal as props to the display component... in line no15...
  let [calVal, setCalVal] = useState("");
  //make a function to handle the button click event and 
  // then we can pass that function as props to the buttons container component... in line no16...
  const onButtonClick=(buttonText)=>{
    if(buttonText==="C"){
      setCalVal("");

    }else if(buttonText==="="){
      //eval function is used to evaluate the expression that we have in the calVal state variable...
      const result= eval(calVal);
      setCalVal(result);

    }else{
      const newDisplayValue = calVal + buttonText;
      setCalVal(newDisplayValue);
    }
  }
  return(
    <div className={styles.calculator}>
      <Display displayValue={calVal}/>
     <Buttonscontainer onButtonClick={onButtonClick}></Buttonscontainer>
    </div>
  )
}
export default App;