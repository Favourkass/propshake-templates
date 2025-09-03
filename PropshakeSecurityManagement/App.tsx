import "react-native-gesture-handler";
import { useState } from "react";
import { ActivityIndicator, StyleSheet, View } from "react-native";
import AppNavigator from "./navigation";
import Toast from "react-native-toast-message";
import AnimatedSplashScreen from "./animatedSplash";
import { useSatoshiFont } from "./fonts-controller";

export default function App() {
  const [showSplash, setShowSplash] = useState(true);
  const fontsLoaded = useSatoshiFont();
if (!fontsLoaded) {
    return (
      <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
        <ActivityIndicator size="large" />
      </View>
    );
  }
  return showSplash ? (
    <AnimatedSplashScreen onFinish={() => setShowSplash(false)} />
  ) : (
    <>
      <AppNavigator />
      <Toast />
    </>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
    alignItems: "center",
    justifyContent: "center",
  },
});
