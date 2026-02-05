import { createContext, useReducer } from "react";

// 1️⃣ Create Context
export const Postlist = createContext({
  postlist: [],
  addPost: () => {},
  deletePost: () => {},
});

// 2️⃣ Reducer
const postlistReducer = (currPostList, action) => {
  switch (action.type) {
    case "ADD_POST":
      return [...currPostList, action.post];
    case "DELETE_POST":
      return currPostList.filter(post => post.id !== action.id);
    default:
      return currPostList;
  }
};

// 3️⃣ Provider
const PostlistProvider = ({ children }) => {
  const [postlist, dispatchPostlist] = useReducer(postlistReducer, DEFAULT_POST_LIST);

  const addPost = (post) => {
    dispatchPostlist({ type: "ADD_POST", post });
  };

  const deletePost = (id) => {
    console.log(`delete post called for${id}`)
    dispatchPostlist({ type: "DELETE_POST", id });
  };

  return (
    <Postlist.Provider value={{ postlist, addPost, deletePost }}>
      {children}
    </Postlist.Provider>
  );
};

// 4️⃣ Default Posts
const DEFAULT_POST_LIST = [
  {
    id: '1',
    title: 'Going to Mumbai',
    body: 'Hi Friends I am going to Mumbai Yaaaa..!',
    reactions: 1,
    userid: '',
    tags: ['vacation', 'Mumbai', 'sapno ki nagari','love'],
  },
  {
    id: '2',
    title: 'Now Engineer Snehal',
    body: 'Graduating ...!',
    reactions: 2,
    userid: '',
    tags: ['dream', 'tech','web developer','cyber security'],
  }
];

export default PostlistProvider;
