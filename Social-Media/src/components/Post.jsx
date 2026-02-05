
import { useContext } from "react";
import{Postlist}from "../store/post-list-provider"
import { RiDeleteBin6Line } from "react-icons/ri";

const Post=({post})=>{
  const{deletePost}=useContext(Postlist);
return (
    <div class="card post-card" style={{width: "18rem" }}>
  
  <div class="card-body">
    <h5 class="card-title">{post.title}
      <span class="position-absolute top-0 start-100 translate-middle badge rounded-pill bg-primary">
    {post.reactions}
    
  </span>
    </h5>
    <p class="card-text">{post.body}</p>
    {post.tags.map(tag=><span key={tag} class="badge text-bg-primary hashtag">#{tag}</span>)}
    
  
  </div>

<button type="button" class="btn btn-outline-danger" onClick={()=>deletePost(post.id)}> <RiDeleteBin6Line /></button>

</div>
);
};
export default Post;