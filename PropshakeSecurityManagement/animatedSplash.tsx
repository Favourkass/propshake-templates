// screens/AnimatedSplashScreen.tsx
import React, { useEffect, useRef } from "react";
import { View, Text, Animated, StyleSheet, Easing } from "react-native";

export default function AnimatedSplashScreen({
  onFinish,
}: {
  onFinish: () => void;
}) {
  const logoX = useRef(new Animated.Value(200)).current; // logo starts off right
  const titleX = useRef(new Animated.Value(-50)).current; // PropShake text starts left
  const titleOpacity = useRef(new Animated.Value(0)).current;

  const subtitleY = useRef(new Animated.Value(20)).current; // Security Mgmt starts below
  const subtitleOpacity = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.sequence([
      // Step 1: Logo in
      Animated.timing(logoX, {
        toValue: 0,
        duration: 1000,
        easing: Easing.out(Easing.quad),
        useNativeDriver: true,
      }),
      // Step 2: Title "PropShake" slide in
      Animated.parallel([
        Animated.timing(titleX, {
          toValue: 0,
          duration: 800,
          easing: Easing.out(Easing.quad),
          useNativeDriver: true,
        }),
        Animated.timing(titleOpacity, {
          toValue: 1,
          duration: 800,
          easing: Easing.out(Easing.quad),
          useNativeDriver: true,
        }),
      ]),
      // Step 3: Subtitle fades in
      Animated.parallel([
        Animated.timing(subtitleY, {
          toValue: 0,
          duration: 800,
          easing: Easing.out(Easing.quad),
          useNativeDriver: true,
        }),
        Animated.timing(subtitleOpacity, {
          toValue: 1,
          duration: 800,
          easing: Easing.out(Easing.quad),
          useNativeDriver: true,
        }),
      ]),
    ]).start(() => {
      setTimeout(onFinish, 800); // move to app
    });
  }, []);

  return (
    <View style={styles.container}>
      {/* Logo + Title + Subtitle */}
      <View style={styles.row}>
        <Animated.Image
          source={require("./assets/logos.png")}
          style={[styles.logo, { transform: [{ translateX: logoX }] }]}
          resizeMode="contain"
        />

        <View style={{ flexDirection: "column" }}>
          {/* App Name */}
          <Animated.Text
            style={[
              styles.appName,
              { opacity: titleOpacity, transform: [{ translateX: titleX }] },
            ]}
          >
            PropShake
          </Animated.Text>

          {/* Subtitle just under PropShake */}
          <Animated.Text
            style={[
              styles.subtitle,
              {
                opacity: subtitleOpacity,
                transform: [{ translateY: subtitleY }],
              },
            ]}
          >
            Security Management
          </Animated.Text>
        </View>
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
    width: 100,
    height: 100,
    marginRight: 10,
  },
  appName: {
    color: "white",
    fontSize: 28,
    fontWeight: "bold",
  },
  subtitle: {
    color: "#ffffffaa",
    fontSize: 18,
    marginTop: 8,
    fontWeight:400
  },
});
