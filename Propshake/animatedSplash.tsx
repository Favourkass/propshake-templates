// screens/AnimatedSplashScreen.tsx
import React, { useEffect, useRef } from "react";
import { View, Animated, StyleSheet, Easing } from "react-native";

export default function AnimatedSplashScreen({ onFinish }: { onFinish: () => void }) {
  const logoX = useRef(new Animated.Value(-200)).current; // logo from left
  const textX = useRef(new Animated.Value(200)).current; // text from right
  const textOpacity = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.sequence([
      // Slide logo into center from left
      Animated.timing(logoX, {
        toValue: 0,
        duration: 1200,
        easing: Easing.out(Easing.quad),
        useNativeDriver: true,
      }),
      // Animate text in from right
      Animated.parallel([
        Animated.timing(textX, {
          toValue: 0,
          duration: 1000,
          easing: Easing.out(Easing.quad),
          useNativeDriver: true,
        }),
        Animated.timing(textOpacity, {
          toValue: 1,
          duration: 1000,
          easing: Easing.out(Easing.quad),
          useNativeDriver: true,
        }),
      ]),
    ]).start(() => {
      setTimeout(onFinish, 600);
    });
  }, []);

  return (
    <View style={styles.container}>
      <View style={styles.row}>
        <Animated.Image
          source={require("./assets/logos.png")}
          style={[
            styles.logo,
            { transform: [{ translateX: logoX }] }
          ]}
          resizeMode="contain"
        />
        <Animated.Text
          style={[
            styles.appName,
            { opacity: textOpacity, transform: [{ translateX: textX }] }
          ]}
        >
          PropShake
        </Animated.Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#0E225A",
    justifyContent: "center",
    alignItems: "center",
  },
  row: {
    flexDirection: "row",
    alignItems: "center",
  },
  logo: {
    width: 150,   // bigger logo
    height: 150,
  },
  appName: {
    color: "white",
    fontSize: 40, // bigger text
    fontWeight: "bold",
    marginLeft: 20,
  },
});
