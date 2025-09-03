// App.tsx
import "react-native-gesture-handler";
import { StatusBar } from "expo-status-bar";
import { GestureHandlerRootView } from "react-native-gesture-handler";
import { SafeAreaProvider } from "react-native-safe-area-context";
import { BottomSheetModalProvider } from "@gorhom/bottom-sheet";
import Toast from "react-native-toast-message";
import { useSatoshiFont } from "./fonts-controllr";

import BaseNavigation from "./navigation/BaseNavigation";
import { ActivityIndicator, View } from "react-native";
import { useState } from "react";
import AnimatedSplashScreen from "./animatedSplash";

export default function App() {
  const fontsLoaded = useSatoshiFont();
  const [showSplash, setShowSplash] = useState(true);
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
      <GestureHandlerRootView style={{ flex: 1 }}>
        <SafeAreaProvider>
          <BottomSheetModalProvider>
            <BaseNavigation />
            <Toast />
            <StatusBar style="auto" />
          </BottomSheetModalProvider>
        </SafeAreaProvider>
      </GestureHandlerRootView>
    </>
  );
}
