import axios from "axios";

const API_URL = "https://localhost:7225/api/User";

const getAuthHeader = () =>({
    headers:{
        Authorization: `Bearer ${localStorage.getItem("token")}`,
    },
});

export const addAddress = (data) =>
  axios.post(`${API_URL}/address`, data, getAuthHeader());

export const getAddressById = (id) =>
  axios.get(`${API_URL}/address/${id}`, getAuthHeader());

export const getAddresses = () =>
  axios.get(`${API_URL}/addresses`, getAuthHeader());

export const updateAddress = (id, data) =>
  axios.put(`${API_URL}/address?addressId=${id}`, data, getAuthHeader());