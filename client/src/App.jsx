import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import "./App.css";

import HomePage from "./pages/HomePage.jsx";
import ViewProductPage from "./pages/ViewProductPage.jsx";


import { UserProvider } from "./contexts/UserContext";

function App() {
 
  const userData = {
    username: "John",
    avatar: "https://placedog.net/100/100",
    level: "platinum",
  };

  return (
    /* ครอบ Router ด้วย UserProvider */
    <UserProvider userData={userData}>
      <div className="App">
        <Router>
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route
              path="/product/view/:id"
              element={<ViewProductPage />}
            />
          </Routes>
        </Router>
      </div>
    </UserProvider>
  );
}

export default App;
