import { useContext, useRef } from "react";
import { Postlist } from "../store/post-list-provider";

const Form=()=>{
  const id=useRef();
  const title=useRef();
  const reactions=useRef();
  const body=useRef();
  const tag=useRef();
  const{addPost}=useContext(Postlist);

  const onSubmitHandle=(event)=>{
    event.preventDefault();
    const userId=id.current.value;
    const postTitle=title.current.value;
    const postreactions=reactions.current.value;
    const postbody=body.current.value;
    const postTags=tag.current.value.trim()
  .split(/\s+/);
     addPost(userId,postTitle,postreactions,postbody,postTags);



  }


return (
    <form  className="create-post" onSubmit={onSubmitHandle}>

      <div class="mb-3">
    <label for="userId" class="form-label">
      Enter you UserId
      </label>
    <input type="text" class="form-control" id="id" 
    ref={id}
    aria-describedby="emailHelp"/>
    
  </div>

  <div class="mb-3">
    <label for="title" class="form-label">
      Title
      </label>
    <input type="text" class="form-control" id="title"
    ref={title}
     aria-describedby="emailHelp"/>
    
  </div>
  <div class="mb-3">
    <label for="reactions" class="form-label">
      Reactions
      </label>
    <input type="text" class="form-control" id="reaction"
    ref={reactions}
     aria-describedby="emailHelp"/>
    
  </div>


   <div class="mb-3">
    <label for="body" class="form-label">
      Post Content
      </label>
    <textarea class="form-control" id="body" 
    ref={body}
    aria-describedby="emailHelp"/>
    
  </div>

   <div class="mb-3">
    <label for="tags" class="form-label">
      Enter your Hashtages
      </label>
    <input type="text" class="form-control" id="tag" 
    ref={tag}
    aria-describedby="emailHelp" placeholder="Enter tags with space"/>
    
  </div>

  
  
  <button type="submit" class="btn btn-primary">Submit</button>
</form>
);

};
export default Form;