import axios from "axios";

const PurchaseAPI = axios.create({
  baseURL: "http://localhost:5000/api",
});

export default PurchaseAPI;