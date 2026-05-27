import { BrowserRouter, Route, Routes } from "react-router-dom";
import "./App.css";
import Navbar from "./components/Navbar";
import Category from "./pages/Category";
import CustomerMenu from "./pages/CustomerMenu";
import Home from "./pages/Home";
import Kitchen from "./pages/Kitchen";
import Login from "./pages/Login";
import Menu from "./pages/Menu";
import Orders from "./pages/Orders";
import Payment from "./pages/Payment";
import PaymentFailed from "./pages/PaymentFailed";
import PaymentSuccess from "./pages/PaymentSuccess";
import Signup from "./pages/Signup";
import Tables from "./pages/Tables";

function App() {
  return (
    <BrowserRouter>
      <Navbar />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/login" element={<Login />} />
        <Route path="/orders" element={<Orders />} />
        <Route path="/tables" element={<Tables />} />
        <Route path="/category" element={<Category />} />
        <Route path="/menu" element={<Menu />} />
        <Route path="/qr/:token" element={<CustomerMenu />} />
        <Route path="/payment/:orderId" element={<Payment />} />
        <Route path="/payment-success/:orderId" element={<PaymentSuccess />} />
        <Route path="/payment-failed" element={<PaymentFailed />} />
        <Route path="/kitchen" element={<Kitchen />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
