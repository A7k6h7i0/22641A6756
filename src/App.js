import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import UrlShortener from "./components/UrlShortener";
import RedirectHandler from "./components/RedirectHandler";
import Logger from "./utils/Logger";

const App = () => {
  
  React.useEffect(() => {
    Logger.info("App mounted successfully");
  }, []);

  return (
    <Router>
      <Routes>
        <Route path="/" element={<UrlShortener />} />
        <Route path="/r/:code" element={<RedirectHandler />} />
      </Routes>
    </Router>
  );
};

export default App;