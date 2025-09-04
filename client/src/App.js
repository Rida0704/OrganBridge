import React, { Fragment, useReducer } from "react";
import AppRoutes from "./components";
import { LayoutContext, layoutState, layoutReducer } from "./components/shop";

function App() {
  console.log("App component rendering");
  const [data, dispatch] = useReducer(layoutReducer, layoutState);
  console.log("App component state:", data);
  
  return (
    <Fragment>
      <LayoutContext.Provider value={{ data, dispatch }}>
        <AppRoutes />
      </LayoutContext.Provider>
    </Fragment>
  );
}

export default App;
