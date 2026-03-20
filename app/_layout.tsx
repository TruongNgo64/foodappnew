import { Stack } from "expo-router";
import AppProvider, { AppContext } from "../context/AppContext";
import { useContext } from "react";

function RootLayoutNav() {
  const { isLoggedIn }: any = useContext(AppContext);

  return (
    <Stack screenOptions={{ headerShown: false }}>
      {!isLoggedIn ? (
        <Stack.Screen name="signin" />
      ) : (
        <Stack.Screen name="(tabs)" />
      )}
    </Stack>
  );
}

export default function RootLayout() {
  return (
    <AppProvider>
      <RootLayoutNav />
    </AppProvider>
  );
}