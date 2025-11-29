import React from "react";
import logo from "./assets/Logo.png"
import menu from "./assets/Container.png"
import icon from "./assets/Icon.png"
import iphone from "./assets/Icon (1).png"
import karta  from "./assets/Icon (2).png"
import fecbook from "./assets/Icon (3).png"
import tw from "./assets/Icon (4).png"
import ni from "./assets/Vector.png"
import burger from "./assets/Icon (5).png"
import Header from "./Components/Header";
import CourseSection from "./Components/CourseSection";
import Cards from "./Components/Cards";
import Footer from "./Components/footer";
import Modules from "./Components/Modules";

export default function App() {

  return (
    <div className="bg-gray-50 min-h-screen">
        <Header/>
        <CourseSection/>
        <Cards/>
        <Modules/>
        <Footer/>

        
      <a href="#" className="fixed bottom-6 left-6 md:left-10 z-40">
   
      </a>
    </div>
  );
}