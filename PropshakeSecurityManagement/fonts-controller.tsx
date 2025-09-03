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
          "Satoshi-Black": require("./assets/fonts/Satoshi-Black.ttf"),
          "Satoshi-Light": require("./assets/fonts/Satoshi-Light.ttf"),
          "Satoshi-Italic": require("./assets/fonts/Satoshi-Italic.ttf"),
        });
        setFontsLoaded(true);
      } catch (e) {
        console.error("Font load error:", e);
      }
    })();
  }, []);

  return fontsLoaded;
}
