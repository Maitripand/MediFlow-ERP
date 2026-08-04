import axios from "axios";

const CustomerAPI = axios.create({
  baseURL:"http://localhost:5000/api"
});

export default CustomerAPI;