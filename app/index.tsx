import { useContext } from "react";
import { AppContext } from "../context/AppContext";
import { Redirect } from "expo-router";

export default function Index() {

  const { isLoggedIn }: any = useContext(AppContext);

  if (isLoggedIn) {
    return <Redirect href="/(tabs)" />;
  }

  return <Redirect href="/signin" />;
}