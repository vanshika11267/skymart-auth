import React, { useContext, useState } from "react";
import Navbaar from "./Navbar";
import Home from "./Home";
import Shop from "./Shop";
import About from "./About";
import { Mystore } from "../contextapi/Auth";

const Hero = () => {

  let { flag, setFlag } = useContext(Mystore);

  return (
    <div>
      <Navbaar />
      <div>
        {
          flag ? <Shop /> : <Home /> 
        }
      </div>
    </div>
  );
};

export default Hero;