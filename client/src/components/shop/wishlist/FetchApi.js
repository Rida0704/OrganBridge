import axios from "axios";
const apiURL = process.env.REACT_APP_API_URL || "http://localhost:8000";

export const wishListProducts = async () => {
  let uId = JSON.parse(localStorage.getItem("jwt")).user._id;
  try {
    let res = await axios.post(`${apiURL}/api/product/wish-product`, {
      uId: uId,
    });
    return res.data;
  } catch (error) {
    console.log(error);
  }
};
