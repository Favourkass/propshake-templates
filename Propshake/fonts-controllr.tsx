import * as Font from "expo-font";
import { useEffect, useState } from "react";

export function useSatoshiFont() {
  const [fontsLoaded, setFontsLoaded] = useState(false);

  useEffect(() => {
    (async () => {
      try {
        await Font.loadAsync({
          "Satoshi-Regular": require("./assets/fonts/Satoshi-Regular.ttf"),
          "Satoshi-Bold": require("./assets/fonts/Satoshi-Bold.ttf"),
        });
        setFontsLoaded(true);
      } catch (e) {
        console.error("Font load error:", e);
        // console.log("Fonts not loadededdd");
      }
    })();
  }, []);
  if (!fontsLoaded) console.log("fontsss not loaded");


  return fontsLoaded;
}
