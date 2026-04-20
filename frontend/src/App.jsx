import "./App.css";
import { Routes, Route, useLocation } from "react-router-dom";
import LoginForm from "./features/auth/components/LoginForm";

function App() {
  const location = useLocation();

  return (
    <>
      <Routes location={location} key={location.pathname}>
        <Route path="/" element={<LoginForm />} />
      </Routes>
    </>
  );
}

export default App;
