import "bootstrap/dist/css/bootstrap.min.css";
import "./App.css";
import Header from "./components/Header";
import Footer from "./components/Footer";
import Sidebar from "./components/Sidebar";
import Form from "./components/CreatePost";
import PostList from "./components/PostList";
import { useState } from "react";
import PostlistProvider from "./store/post-list-provider"; // ✅ Correct import

function App() {
  const [selectedtab, setselectedtab] = useState("Home");

  return (
    <PostlistProvider>
      <div className="app-container">
        <Header />

        <div className="main-layout">
          <Sidebar selectedtab={selectedtab} setselectedtab={setselectedtab} />

          <div className="page-content">
            {selectedtab === "Home" ? <PostList /> : <Form />}
          </div>
        </div>

        <Footer />
      </div>
    </PostlistProvider>
  );
}

export default App;
