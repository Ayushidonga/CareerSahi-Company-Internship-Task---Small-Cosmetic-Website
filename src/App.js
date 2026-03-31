import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { useState, useEffect } from "react";
import AdminProfile from "./components/AdminProfile";
import AdminRegister from "./components/AdminRegister"
import CategoryCRUD from "./components/CategoryCRUD";
import Dashboard from "./components/Dashboard";
import DetailUser from "./components/DetailUser";
import Feedback from "./components/Feedback";
import GuestFeedback from "./components/GuestFeedback"
import { GuestHome } from './components/GuestHome';
import GuestNavbar from './components/GuestNavbar';
import GuestProductDetail from './components/GuestProductDetail';
import GuestProducts from './components/GuestProducts';
import GuestViewFeedback from './components/GuestViewFeedback';
import Login from "./components/Login";
import Navbar from "./components/Navbar";
import OrderSuccess from "./components/OrderSuccess";
import ProductCRUD from "./components/ProductCRUD";
import UserAboutus from "./components/UserAboutus";
import UserFeedback from "./components/UserFeedback";
import UserFinalPayment from "./components/UserFinalPayment";
import UserHome from "./components/UserHome";
import UserLogin from "./components/UserLogin";
import UserNavbar from "./components/UserNavbar";
import UserPayment from "./components/UserPayment";
import UserProducts from "./components/UserProducts";
import UserRegister from "./components/UserRegister";
import './App.css';

function PrivateRoute({ children }) {
  return localStorage.getItem("auth") ? children : <Navigate to="/" />;
}

function App() {
  const isAdmin = localStorage.getItem("auth") === "true";
  const isUser = localStorage.getItem("userAuth") === "true";
    const isGuest = localStorage.getItem("userAuth") === "true";
    const [isNavVisible, setIsNavVisible] = useState(true); // control navbar visibility

  // today Date and Time Show
  const today = new Date();
  function formatDate(date) {
    return new Intl.DateTimeFormat("en-US", { weekday: "long", month: "long", day: "numeric", year: "numeric" }).format(date);
  }

  const [time, setTime] = useState("");
  useEffect(() => {
    // update clock every 1 second and cleanup on unmount
    const interval = setInterval(() => {
      const now = new Date();
      setTime(now.toLocaleTimeString());
    }, 1000);

    return () => clearInterval(interval);
  }, []);
 
  return (
  
    <BrowserRouter>
    {isNavVisible && (isAdmin ? <Navbar /> : isUser ? <UserNavbar /> : <GuestNavbar />)}

{/* {window.location.pathname !== "/dashboard" &&
  (isAdmin ? <Navbar /> : isUser ? <UserNavbar /> : <GuestNavbar />)
} */}
      <Routes>
        {/* Auth / Admin routes */}
        <Route path="/AdminRegister" element={<AdminRegister />} />
        <Route path="/login" element={<Login />} />
        <Route path="/categories" element={<PrivateRoute><CategoryCRUD /></PrivateRoute>} />
        <Route path="/products" element={<PrivateRoute><ProductCRUD /></PrivateRoute>} />
        <Route path="/view-feedback" element={<PrivateRoute><Feedback /></PrivateRoute>} />
        <Route path="/guestview-feedback"  element={<PrivateRoute><GuestViewFeedback /></PrivateRoute>} />
        <Route path="/admin-profile" element={<AdminProfile />} />
        <Route path="/view-user" element={<PrivateRoute><DetailUser /></PrivateRoute>}  />
        <Route
  path="/dashboard"
  element={
    <Dashboard
      isNavVisible={isNavVisible}
      setIsNavVisible={setIsNavVisible}
    />
  }
/>

        {/*guest- User Panel */}
        <Route path="/guest-feedback" element={<GuestFeedback />} />
        <Route path="/guest-products" element={<GuestProducts />} />
        <Route path="/guest-product/:id" element={<GuestProductDetail />} />
        <Route path="/guest-home" element={<GuestHome />} />
        {/*User Panel */}

        <Route path="/user-home" element={<UserHome />} />
        <Route path="/user-register" element={<UserRegister />} />
        <Route path="/user-login" element={<UserLogin />} />
           <Route path="/user-aboutus" element={<UserAboutus />} />

        <Route path="/feedback" element={<UserFeedback />} />
        <Route path="/view-products" element={<UserProducts />} />
        <Route path="/userproduct/:id" element={<UserPayment />} />
        <Route path="/UserFinalPayment" element={<UserFinalPayment />} />
        <Route path="/order-success" element={<OrderSuccess />} />
 
       
        {/* Default landing page (root) */}
        <Route
          path="/"
          element={
            <>
              <h2
                className="text-center mt-5"
                style={{
                  backgroundImage: "linear-gradient(to left, violet, indigo, blue, green, yellow, orange, red)",
                  WebkitBackgroundClip: "text",
                  backgroundClip: "text",
                  color: "transparent",
                }}
              >
                {isAdmin ? "Welcome, Admin!" : isUser ? "Welcome, User!" : "Welcome, please login"}
              </h2>

              <h5
                className="text-center mt-5"
                style={{
                  backgroundImage: "linear-gradient(to left, indigo, green, red)",
                  WebkitBackgroundClip: "text",
                  backgroundClip: "text",
                  color: "transparent",
                }}
              >
                Today is {formatDate(today)} and time is {time}
              </h5>
            </>
          }
        />
      </Routes>
    </BrowserRouter>
  );
}
export default App;