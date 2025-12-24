import style from "./Buttons.module.css"
const Buttons=({onButtonClick})=>{
    let buttonList=['c',1,2,'+',3,4,'-',5,6,'*',7,8,'/',9,'=',0,'.']
return( <div className={style.btnContainer}>
    {buttonList.map(btn=><button className={style.btn} 
    onClick={()=>onButtonClick(btn)} key={btn} >
        {btn}
        </button>)}
        
       
      </div>)
}
export default Buttons