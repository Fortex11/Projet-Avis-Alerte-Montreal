import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "./pages/Home/Home";
import AlertDetail from "./pages/AlertDetail/AlertDetail";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/alertes/:id" element={<AlertDetail />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;