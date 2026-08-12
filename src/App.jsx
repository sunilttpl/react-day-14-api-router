import { Routes, Route } from "react-router-dom";

import Products from "./pages/Products";
import ProductDetails from "./pages/ProductDetails";
import NotFound from "./pages/NotFound";
import  "./app.css";
function App() {
  return (
    <Routes>
      <Route path="/" element={<Products />} />

      <Route path="/products" element={<Products />} />

      <Route
        path="/products/:id"
        element={<ProductDetails />}
      />

      <Route path="*" element={<NotFound />} />
    </Routes>
  );
}

export default App;