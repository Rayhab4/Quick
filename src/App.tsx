import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import LoginPage from "./LoginPage";
import AddRide from "./AddRides";

const App: React.FC = () => {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<LoginPage />} />
        <Route path="/addrides" element={<AddRide />} />
      </Routes>
    </Router>
  );
};

export default App;
