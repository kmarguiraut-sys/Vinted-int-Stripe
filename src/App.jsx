import "./App.css";
import { useState } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { Elements } from "@stripe/react-stripe-js";
import { loadStripe } from "@stripe/stripe-js";
import Home from "./pages/Home/Home";
import Offer from "./pages/Offer/Offer";
import Header from "./components/Header/Header";
import Signup from "./pages/Signup/Signup";
import Login from "./pages/Login/Login";
import Cookies from "js-cookie";
import Publish from "./pages/Publish/Publish";
import CheckoutForm from "./components/CheckoutForm/CheckoutForm";

const stripePromise = loadStripe(
  "pk_test_51HCObyDVswqktOkX6VVcoA7V2sjOJCUB4FBt3EOiAdSz5vWudpWxwcSY8z2feWXBq6lwMgAb5IVZZ1p84ntLq03H00LDVc2RwP",
  {
    title: "Le Titre de l'annonce",
    amount: 10, // le prix indiquée dans l'annonce
  },
);

function App() {
  const [isConnected, setIsConnected] = useState(false);
  const [title, setTitle] = useState("");
  const [priceMin, setPriceMin] = useState(0);
  const [priceMax, setPriceMax] = useState(1000);

  const handleToken = (token) => {
    if (token) {
      Cookies.set("userToken", token);
      setIsConnected(true);
    } else {
      Cookies.remove("userToken");
      setIsConnected(false);
    }
  };

  const options = {
    mode: "payment",
    amount: 1099, // le montant est en centimes !
    currency: "eur",
    // Fully customizable with appearance API.
    appearance: {
      /*...*/
    },
  };

  return (
    <Router>
      <Header
        handleToken={handleToken}
        setIsConnected={setIsConnected}
        title={title}
        setTitle={setTitle}
        priceMin={priceMin}
        priceMax={priceMax}
        setPriceMin={setPriceMin}
        setPriceMax={setPriceMax}
      />
      <Routes>
        <Route
          path="/"
          element={
            <Home title={title} priceMin={priceMin} priceMax={priceMax} />
          }
        />
        <Route path="/offers/:id" element={<Offer />} />
        <Route
          path="/signup"
          element={
            <Signup
              isConnected={isConnected}
              setIsConnected={setIsConnected}
              handleToken={handleToken}
            />
          }
        />
        <Route
          path="/login"
          element={
            <Login
              isConnected={isConnected}
              setIsConnected={setIsConnected}
              handleToken={handleToken}
            />
          }
        />
        <Route path="/publish" element={<Publish />} />
        <Route
          path="*"
          element={
            <div className="container">Vous n'êtes pas censés etre ici</div>
          }
        />
        <Route
          path="/payment"
          element={
            <Elements stripe={stripePromise} options={options}>
              <CheckoutForm />
            </Elements>
          }
        />
        {/*Should I store my elements whithin this <Route /> or should it be by itself? */}
      </Routes>
    </Router>
  );
}

export default App;
