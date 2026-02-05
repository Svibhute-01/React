import { useContext } from "react";
import Post from "./Post";
import { Postlist } from "../store/post-list-provider";

const PostList = () => {
   const { postlist } = useContext(Postlist); // ✅ use correct context
   console.log(postlist);

   return (
       <>
           {postlist.map((post) => (
               <Post key={post.id} post={post} />
           ))}
       </>
   );
}

export default PostList;
