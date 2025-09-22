import { Route, BrowserRouter as Router, Routes } from "react-router-dom";
import { PostItPages } from "./pages/postitPages";

export default function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<PostItPages />} />
      </Routes>
    </Router>
  );
}
