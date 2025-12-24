import style from "./App.module.css";
import Display from "./components/display";
import Buttons from "./components/Buttons";
import { useState } from "react";


function App() {
  let[calVal,setCalval]=useState("");
  const onButtonClick=(btnText)=>{
    console.log(btnText);
    if(btnText==='c'){
      setCalval("");

    }else if(btnText==='='){
      const result=eval(calVal);
      setCalval(result);
    }else{
      const newDisplayVal=calVal+btnText;
      setCalval(newDisplayVal);
    }
  
  }

  return (
    <div className={style.calculator}>
      < Display displayValue={calVal}></Display>
     <Buttons onButtonClick={onButtonClick}></Buttons>
    </div>
  );
}

export default App;
