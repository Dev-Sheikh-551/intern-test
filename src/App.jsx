import { Routes, Route } from "react-router";
import Products from "./Pages/Products.jsx";
import Home from "./Pages/Home.jsx";

function App() {
  return (
    <>
      <div>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/products" element={<Products />} />
          <Route path="*" element={<h1>Page Not Found</h1>} />
        </Routes>
      </div>
    </>
  );
}

export default App;
