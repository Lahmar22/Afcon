import { BrowserRouter, Routes, Route } from "react-router-dom";
import QuarterFinals from "../pages/QuarterFinals";

export default function Router() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<QuarterFinals />} />
      </Routes>
    </BrowserRouter>
  );
}