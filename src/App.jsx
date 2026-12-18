import { BrowserRouter, Link, Route, Routes } from "react-router-dom";

import Home from "./Home";
import Veg from "./Veg";
import NonVeg from "./NonVeg";
import AboutUs from "./AboutUs";
import Cart from "./Cart";

import { useSelector } from "react-redux";
import "./App.css";
import Refreshments from "./Refreshments";
import { FcHome, FcLeave, FcPlanner } from "react-icons/fc";
import { FaBacon, FaDrumstickBite, FaFish, FaGlassCheers, FaHome, FaIceCream, FaLeaf, FaSeedling, FaShoppingCart } from "react-icons/fa";
import { LuCupSoda, LuHeartHandshake, LuHouse, LuInfo, LuSalad, LuShoppingCart, LuSprout, LuUtensils } from "react-icons/lu";
import { GiChickenLeg, GiCupcake, GiMeat, GiPlantSeed } from "react-icons/gi";
import { PiPlantFill } from "react-icons/pi";
import { FaPeopleGroup } from "react-icons/fa6";
import { HiOutlineInformationCircle } from "react-icons/hi";

function App() {
  let cartItems = useSelector((globalState) => globalState.cart);

  return (
    <BrowserRouter>
      <nav className="navbar">

        <Link to="/home" className="logo">
          <FaSeedling /> sprout & spoon
        </Link>
        
        <div className="nav-links">
          <Link to="/home"><FaHome /> Home</Link>

          <Link to="/veg"><PiPlantFill /> Veg</Link>

          <Link to="/nonveg"><GiMeat /> Non-Veg</Link>

          <Link to="/refreshments"><FaGlassCheers /> Refreshments</Link>

          <Link to="/aboutus"><LuHeartHandshake /> About Us</Link>

          <Link to="/cart" className="cart-link">
            <FaShoppingCart /> Cart
            <span className="cart-count">{cartItems.length}</span>
          </Link>
        </div>

      </nav>

      <div className="page-content">
        <Routes>
          <Route path="/home" element={<Home />} />
          <Route path="/veg" element={<Veg />} />
          <Route path="/nonveg" element={<NonVeg />} />
          <Route path="/refreshments" element={<Refreshments />} />
          <Route path="/aboutus" element={<AboutUs />} />
          <Route path="/cart" element={<Cart />} />
          
        </Routes>
      </div>
    </BrowserRouter>
  );
}

export default App;
