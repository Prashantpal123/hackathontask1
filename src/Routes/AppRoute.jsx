import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import Library from "../page/Library";
import ThemeProvider from "../Contexts/ThemeContext";
const AppRoute = () => {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Navigate to="/library" />} />
        <Route path="/library" element={<Library />} />
      </Routes>
    </BrowserRouter>
  );
};

export default AppRoute;
