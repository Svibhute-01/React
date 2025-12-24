import { MdDelete } from "react-icons/md";
function TOdoitem({to_do,date,handleDeleteClick}){
  
    return(
    <div className="row">
    <div className="col-6">{to_do}</div>
    <div className="col-4">{date}</div>
    <div className="col-2"><button type="button" className="btn btn-danger" onClick={()=>handleDeleteClick(to_do)}><MdDelete/></button></div>
  </div>
    )
}
export default TOdoitem