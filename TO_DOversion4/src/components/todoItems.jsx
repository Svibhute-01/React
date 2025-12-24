import TOdoitem from "./TOdoItem"
const TodoItems=({todoItems,onDeleteClick})=>{
    return(<>
    {todoItems.map(item=><TOdoitem key={item.name + item.date} to_do={item.name} date={item.date} handleDeleteClick={onDeleteClick}></TOdoitem>)}
        
  
  </>
    )
}

export default TodoItems