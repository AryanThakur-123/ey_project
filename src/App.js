import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import LandingPage from "./components/LandingPage";
import LoginSignupForm from "./components/LoginSignupForm";

function App() {
  return (
    <Router>
      <div
        className="h-screen w-screen bg-cover bg-center flex justify-center items-center"
        style={{ backgroundImage: "url('/bg.png')" }}
      >
        <Routes>
          <Route path="/" element={<LandingPage />} />
          <Route path="/login" element={<LoginSignupForm />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
