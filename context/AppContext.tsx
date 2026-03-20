import { createContext, useState, useEffect } from "react";
import AsyncStorage from "@react-native-async-storage/async-storage";

export const AppContext = createContext<any>(null);

export default function AppProvider({ children }: any) {

  const [isLoggedIn, setIsLoggedIn] = useState(false);

  useEffect(() => {
    load();
  }, []);

  const load = async () => {
    const data = await AsyncStorage.getItem("login");
    if (data === "true") setIsLoggedIn(true);
  };

  const login = async () => {
    setIsLoggedIn(true);
    await AsyncStorage.setItem("login", "true");
  };

  const logout = async () => {
    setIsLoggedIn(false);
    await AsyncStorage.setItem("login", "false");
  };

  return (
    <AppContext.Provider value={{ isLoggedIn, login, logout }}>
      {children}
    </AppContext.Provider>
  );
}