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
import { FaBacon, FaDrumstickBite, FaFish, FaGlassCheers, FaHome, FaIceCream, FaLeaf, FaSeedling, FaShoppingCart, FaUserCircle } from "react-icons/fa";
import { LuCupSoda, LuHeartHandshake, LuHouse, LuInfo, LuLogIn, LuSalad, LuShoppingCart, LuSprout, LuUtensils } from "react-icons/lu";
import { GiChickenLeg, GiCupcake, GiMeat, GiPlantSeed } from "react-icons/gi";
import { PiPlantFill } from "react-icons/pi";
import { FaPeopleGroup } from "react-icons/fa6";
import { HiOutlineInformationCircle } from "react-icons/hi";
import SignUp from "./SignUp";
import SignIn from "./SignIn";
import { FiLock, FiLogIn, FiUser, FiUserCheck } from "react-icons/fi";
import { MdLogin } from "react-icons/md";
import { RiLoginBoxLine, RiUser3Line } from "react-icons/ri";
import { IoLogOutOutline } from "react-icons/io5";
import { BiLogIn } from "react-icons/bi";
import { HiArrowRightOnRectangle } from "react-icons/hi2";

function App() {
  let cartItems = useSelector((globalState) => globalState.cart);
  let user = JSON.parse(localStorage.getItem("signedInUser"));

  let signoutLogics = () =>{
     // Remove signed in user
    localStorage.removeItem("signedInUser");

    // Refresh page
    window.location.reload();
  }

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


          {user ? (
              <>
                <span>Welcome, {user.email.substring(0, user.email.indexOf("@"))}</span>
		           <button onClick={signoutLogics}>Signout</button>
               </>
            ): (
            <Link to="/signin" className="nav-link">
              <span> <FaUserCircle /> SignIn </span>
            </Link>
            )}


        </div>

      </nav>

      <div className="page-content">
        <Routes>
          <Route path="/home" element={<Home />} />
          <Route path="/veg" element={<Veg />} />
          <Route path="/nonveg" element={<NonVeg />} />
          <Route path="/refreshments" element={<Refreshments />} />
          <Route path="/aboutus" element={<AboutUs />} />
          <Route path="/signup" element={<SignUp />} />
          <Route path="/signin" element={<SignIn />} />
          <Route path="/cart" element={<Cart />} />
        </Routes>
      </div>
    </BrowserRouter>
  );
}

export default App;
