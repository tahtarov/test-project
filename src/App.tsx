import { Routes, Route } from "react-router-dom";
import { Layout } from "./components/Layout";
import { PostList } from "./components/PostList";

function App() {
  return (
    <Routes>
      <Route path="/" element={<Layout />}>
        <Route index element={<PostList />} />
        {/* <Route path="post/:postId" element={<PostDetail />} /> */}
      </Route>
    </Routes>
  );
}

export default App;
