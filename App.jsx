<<<<<<< HEAD
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

// Pages
import Index from "./pages/Index";
import Dashboard from "./pages/Dashboard";
import UploadTargets from "./pages/UploadTargets";
import PhishingPage from "./pages/PhishingPage";
import ResultPage from "./pages/ResultPage";

// Components
import Navbar from "./components/Navbar";

function App() {
  return (
    <Router>
      <Navbar />

      <Routes>
        <Route path="/" element={<Index />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/upload" element={<UploadTargets />} />
        <Route path="/phishing" element={<PhishingPage />} />
        <Route path="/results" element={<ResultPage />} />
      </Routes>
    </Router>
  );
}

=======
function App(){
    return<h1>Phishscale Working</h1>
}
>>>>>>> 457ed65 (deploy)
export default App;