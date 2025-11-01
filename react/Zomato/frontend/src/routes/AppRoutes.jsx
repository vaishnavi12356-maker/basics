import React from "react";
import { BrowserRouter as Router, Route, Routes } from "react-router-dom";
import FoodPartnerRegister from "../pages/FoodPartnerRegister";
import UserRegister from "../pages/UserRegister";
import UserLogin from "../pages/UserLogin";
import FoodPartnerLogin from "../pages/FoodPartnerLogin";
import ChooseRegister from "../pages/ChooseRegister";
import Home from "../pages/general/Home";
import CreateFood from "../food-partner/CreateFood";
import Profile from "../food-partner/Profile";
import BottomNav from "../components/BottomNav";

const AppRoutes = () => {
  return (
    <Router>
      <Routes>
        <Route path="/register" element={<ChooseRegister />} />
        <Route path="/user/register" element={<UserRegister />} />
        <Route path="/user/login" element={<UserLogin />} />
        <Route
          path="/food-partner/register"
          element={<FoodPartnerRegister />}
        />
        <Route path="/food-partner/login" element={<FoodPartnerLogin />} />
        <Route path="/" element={<Home />} />
        <Route path="/create-food" element={<CreateFood/>} />
        <Route path="/food-partner/:id" element={<Profile/>} />
      </Routes>
      <BottomNav />
    </Router>
  );
};

export default AppRoutes;
