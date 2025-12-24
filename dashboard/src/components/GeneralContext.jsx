import React from "react";

const GeneralContext = React.createContext({
  openBuyWindow: () => {},
  closeBuyWindow: () => {},
});

export const GeneralContextProvider = (props) => {
  return (
    <GeneralContext.Provider value={{}}>
      {props.children}
    </GeneralContext.Provider>
  );
};

export default GeneralContext;