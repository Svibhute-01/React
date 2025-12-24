import { useState } from "react"

function Addtodo({onAddbtn}){
  let[task,setTask]=useState();
  let[dueDate,setDuedate]=useState();

  const handletaskOnChange=(event)=>{
console.log(event.target.value);
setTask(event.target.value);
  };

  const handledateOnChange=(event)=>{
console.log(event.target.value);
setDuedate(event.target.value)
  };

  const handleAddButtonClicked=()=>{
  onAddbtn(task,dueDate);
  setTask("");
  setDuedate("");
  }
    return (
<div className="row">
    <div className="col-6"><input type="text" placeholder="Enter TO_DO" onChange={handletaskOnChange}  value={task}    ></input></div>
    <div className="col-4"><input type="date"  onChange={handledateOnChange} value={dueDate} /></div>
    <div className="col-2"><button type="button" className="btn btn-success" onClick={handleAddButtonClicked }     >Add</button></div>
  </div>
    )

}
export default Addtodo