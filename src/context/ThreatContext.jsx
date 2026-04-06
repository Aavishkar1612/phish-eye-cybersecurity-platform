import { createContext, useContext, useState } from "react";

const ThreatContext = createContext();

export const ThreatProvider = ({ children }) => {
  const [threats, setThreats] = useState([]);

  return (
    <ThreatContext.Provider value={{ threats, setThreats }}>
      {children}
    </ThreatContext.Provider>
  );
};

export const useThreat = () => useContext(ThreatContext);