import { BrowserRouter } from "react-router-dom";
import AppRoutes from "./route/index.tsx";
import "./redux/feature/product/productApi";

function App() {
  return (
    <BrowserRouter>
      <AppRoutes />
    </BrowserRouter>
  );
}

export default App;
