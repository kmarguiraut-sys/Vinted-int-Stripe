import "./Payment.css";
import { useLocation } from "react-router-dom";
import axios from "axios";

const Payment = () => {
  const location = useLocation();
  const { title } = location.state;

  return <span>{title}</span>;
};

export default Payment;
