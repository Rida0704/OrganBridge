import axios from "axios";
const apiURL = process.env.REACT_APP_API_URL || "http://localhost:8000";

const BearerToken = () =>
  localStorage.getItem("jwt") ? JSON.parse(localStorage.getItem("jwt")).token : false;

const Headers = () => {
  return {
    headers: { Authorization: `Bearer ${BearerToken()}` },
  };
};

export const getAllCategory = async () => {
  try {
    let res = await axios.get(`${apiURL}/api/category/all-category`);
    return res.data;
  } catch (error) {
    console.log(error);
  }
};

export const createCategory = async (formData) => {
  try {
    let res = await axios.post(`${apiURL}/api/category/add-category`, formData, Headers());
    return res.data;
  } catch (error) {
    console.log(error);
  }
};

export const editCategory = async (formData) => {
  try {
    let res = await axios.post(`${apiURL}/api/category/edit-category`, formData, Headers());
    return res.data;
  } catch (error) {
    console.log(error);
  }
};

export const deleteCategory = async (cId) => {
  try {
    let res = await axios.post(`${apiURL}/api/category/delete-category`, { cId }, Headers());
    return res.data;
  } catch (error) {
    console.log(error);
  }
};
