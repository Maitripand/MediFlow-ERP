import axios from "axios";

const SupplierAPI = axios.create({
  baseURL: "http://localhost:5000/api",
});

export default SupplierAPI;