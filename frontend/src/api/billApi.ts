import axios from "axios";

const BillAPI = axios.create({
  baseURL: "http://localhost:5000/api",
});

export default BillAPI;