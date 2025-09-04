import React, { Fragment, createContext, useReducer, useEffect } from "react";
import Layout from "../layout";
import Slider from "./Slider";
import ProductCategory from "./ProductCategory";
import { homeState, homeReducer } from "./HomeContext";
import SingleProduct from "./SingleProduct";
import { getAllProduct } from "../../admin/products/FetchApi";

export const HomeContext = createContext();

const HomeComponent = () => {
  const { dispatch } = React.useContext(HomeContext);

  useEffect(() => {
    console.log("HomeComponent mounted");
    const loadProducts = async () => {
      try {
        console.log("Loading products from API...");
        console.log("API URL:", process.env.REACT_APP_API_URL || "http://localhost:8000/api");
        
        const responseData = await getAllProduct();
        console.log("API Response:", responseData);
        
        if (responseData && responseData.Products) {
          dispatch({ type: "setProducts", payload: responseData.Products });
          console.log("Products loaded successfully:", responseData.Products.length);
        } else {
          console.log("No products found in response");
          dispatch({ type: "setProducts", payload: [] });
        }
      } catch (error) {
        console.error("Error loading products:", error);
        console.error("Error details:", error.response?.data || error.message);
        dispatch({ type: "setProducts", payload: [] });
      }
    };
    
    loadProducts();
  }, [dispatch]);

  console.log("HomeComponent rendering");

  return (
    <Fragment>
      <div style={{ paddingTop: "100px" }}>
        <Slider />
        {/* Category, Search & Filter Section */}
        <section className="m-4 md:mx-8 md:my-6">
          <ProductCategory />
        </section>
        {/* Product Section */}
        <section className="m-4 md:mx-8 md:my-6 grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
          <SingleProduct />
        </section>
      </div>
    </Fragment>
  );
};

const Home = (props) => {
  const [data, dispatch] = useReducer(homeReducer, homeState);
  console.log("Home component rendering with data:", data);
  
  return (
    <Fragment>
      <HomeContext.Provider value={{ data, dispatch }}>
        <Layout children={<HomeComponent />} />
      </HomeContext.Provider>
    </Fragment>
  );
};

export default Home;
