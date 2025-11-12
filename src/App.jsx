import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./Navbar";
import Footer from "./Footer";
import LandingPage from "./components/LandingPage";
import Categories from "./components/Categories";
import Features from "./components/Features";
import Dishes from "./components/Dishes";
import ViewRecipePage from "./components/ViewReceipe";
import Login from "./Login";
import AdminPanel from "./components/AdminPanel";

const App = () => {
  return (
    <Router>
      <Routes>
        {/* Login page only */}
        <Route path="/" element={<Login />} />

        {/* All other pages include Navbar + Footer */}
        <Route
          path="*"
          element={
            <>
              <Navbar />

              <div className="pt-[100px]">
                <Routes>
                  <Route
                    path="/home"
                    element={
                      <>
                        {/* Sections with IDs for smooth scroll */}
                        <div id="home">
                          <LandingPage />
                        </div>

                        <div id="categories">
                          <Categories />
                        </div>

                        <div id="recipes">
                          <Features />
                        </div>
                      </>
                    }
                  />

                  <Route path="/dishes/:category" element={<Dishes />} />
                  <Route path="/recipe/:id" element={<ViewRecipePage />} />
                  <Route path="/admin" element={<AdminPanel />} />
                </Routes>
              </div>

              <div id="contact">
                <Footer />
              </div>
            </>
          }
        />
      </Routes>
    </Router>
  );
};

export default App;