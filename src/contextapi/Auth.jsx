import { createContext, useState } from "react";

export let Mystore = createContext();

export let MystoreProvider = ({ children }) => {

  let [toggle, setToggle] = useState(false);

  let [registereduser, setRegistereduser] = useState(
    JSON.parse(localStorage.getItem("reg user")) || []
  );

  let [loginuser, setLoginuser] = useState([]);

  let [flag, setFlag] = useState(false);

  let [productcard, setProductcard] = useState([]);

  return (
    <Mystore.Provider
      value={{
        toggle,
        setToggle,
        registereduser,
        setRegistereduser,
        loginuser,
        setLoginuser,
        flag,
        setFlag,
        productcard,
        setProductcard,
      }}
    >
      {children}
    </Mystore.Provider>
  );
};
export default MystoreProvider;