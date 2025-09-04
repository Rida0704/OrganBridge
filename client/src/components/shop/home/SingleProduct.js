import React, { Fragment, useContext } from "react";
import { useNavigate } from "react-router-dom";
import { HomeContext } from "./index";
import { isWishReq, unWishReq, isWish } from "./Mixins";

const apiURL = process.env.REACT_APP_API_URL || "http://localhost:8000";

const SingleProduct = (props) => {
  const { data } = useContext(HomeContext);
  const { products } = data;
  const navigate = useNavigate();

  /* WhisList State */
  const [wList, setWlist] = React.useState(
    JSON.parse(localStorage.getItem("wishList")) || []
  );

  const addToWishList = async (id) => {
    if (isWish(id, wList)) {
      unWishReq(null, id, setWlist);
    } else {
      isWishReq(null, id, setWlist);
    }
  };

  return (
    <Fragment>
      {products && products.length > 0 ? (
        products.map((item, index) => {
          return (
            <div key={index} className="col-span-1 m-2">
              <div className="w-full p-1 border border-gray-200 rounded-lg shadow-sm">
                <div className="relative">
                  <img
                    className="w-full h-48 object-cover rounded-lg"
                    src={`${apiURL}/uploads/products/${item.pImages[0]}`}
                    alt={item.pName}
                  />
                  <div className="absolute top-2 right-2">
                    <div
                      onClick={(e) => addToWishList(item._id)}
                      className={`w-8 h-8 rounded-full flex items-center justify-center cursor-pointer ${
                        isWish(item._id, wList)
                          ? "bg-red-500 text-white"
                          : "bg-white text-gray-600"
                      }`}
                    >
                      <svg
                        className="w-4 h-4"
                        fill="currentColor"
                        viewBox="0 0 20 20"
                        xmlns="http://www.w3.org/2000/svg"
                      >
                        <path
                          fillRule="evenodd"
                          d="M3.172 5.172a4 4 0 015.656 0L10 6.343l1.172-1.171a4 4 0 115.656 5.656L10 17.657l-6.828-6.829a4 4 0 010-5.656z"
                          clipRule="evenodd"
                        />
                      </svg>
                    </div>
                  </div>
                </div>
                <div className="p-4">
                  <h3
                    onClick={(e) => navigate(`/products/${item._id}`)}
                    className="text-lg font-semibold text-gray-800 cursor-pointer hover:text-yellow-700"
                  >
                    {item.pName}
                  </h3>
                  <p className="text-sm text-gray-600 mt-1">{item.pDescription}</p>
                  <div className="flex justify-between items-center mt-3">
                    <span className="text-lg font-bold text-yellow-700">
                      ${item.pPrice}
                    </span>
                    <button
                      onClick={(e) => navigate(`/products/${item._id}`)}
                      className="bg-yellow-700 text-white px-4 py-2 rounded-lg hover:bg-yellow-800 transition-colors"
                    >
                      View Details
                    </button>
                  </div>
                </div>
              </div>
            </div>
          );
        })
      ) : (
        <div className="col-span-full text-center py-8">
          <p className="text-gray-500 text-lg">No products available</p>
        </div>
      )}
    </Fragment>
  );
};

export default SingleProduct;
