import React, { useState } from "react";
import {
  View,
  Text,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  TouchableOpacity,
  Alert,
} from "react-native";
import tw from "twrnc";
import DynamicButton from "../../components/button";
import DynamicInput from "../../components/Input";
import api from "../../constants/api";
import Toast from "../../components/toastComponent";
import * as SecureStore from "expo-secure-store";
export default function LoginScreen({ navigation }: any) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const isActive = email.length > 0 && password.length > 0;
  const [toast, setToast] = useState<null | {
    type: "success" | "error";
    msg: string;
  }>(null);

  const handleLogin = async () => {
    if (!isActive) return;

    try {
      setLoading(true);
      const response = await api.post("/api/resident/login", {
        email: email,
        password: password,
      });
      setToast({ type: "success", msg: response.data.message });
      console.log("Login Response:", response.data.data.access_token);
     const token = response.data?.data?.access_token;
    if (token.name) {
      await SecureStore.setItemAsync("token", token.name); // ✅ stored securely
    }
      //   setLoginData(response.data);
      // Example: Check response and navigate
      navigation.navigate("HomeDrawer");
      setToast({ type: "success", msg: response.data.message });
      //   Alert.alert("Succesful", response.data?.message || "Login successful");
    } catch (error: any) {
      console.error("Login Error:", error);
      setToast({
        type: "error",
        msg: error.response?.data.message || "Request Failed",
      });
      //   Alert.alert(
      //     "Error",
      //     error.response?.data?.message || "Something went wrong"
      //   );
    } finally {
      setLoading(false);
    }
  };

  return (
    <KeyboardAvoidingView
      style={tw`flex-1 bg-white`}
      behavior={Platform.OS === "ios" ? "padding" : undefined}
    >
      <View style={tw`flex-1 justify-between px-6 mt-15`}>
        {/* Top content */}
        <View>
          {toast && (
            <Toast
              type={toast.type}
              message={toast.msg}
              onClose={() => setToast(null)}
            />
          )}
          <Text style={tw`text-2xl font-bold mb-2`}>Welcome,</Text>
          <Text style={tw`text-gray-500 mb-6`}>
            Please enter your login details below to proceed
          </Text>

          <DynamicInput
            label="Email Address"
            placeholder="Enter Email Address"
            value={email}
            onChangeText={setEmail}
            type="text"
          />

          <DynamicInput
            label="Password"
            placeholder="Enter Password"
            value={password}
            onChangeText={setPassword}
            type="password"
            error={error}
          />
          <TouchableOpacity
            onPress={() => navigation.navigate("ForgotPassword")}
          >
            <Text style={tw`text-[#F24A00] font-bold`}>Forgot Password?</Text>
          </TouchableOpacity>
        </View>

        {/* Bottom button */}
        <View style={tw`mb-8`}>
          <DynamicButton
            text="Sign In"
            onPress={() => {
              handleLogin();
              // navigation.navigate("Main");
            }}
            isActive={isActive}
            loading={loading}
          />
          <Text style={tw`mt-4 text-center text-gray-500`}>
            Don’t have an account?{" "}
            <TouchableOpacity onPress={() => navigation.navigate("Signup")}>
              <Text style={tw`text-[#F24A00] font-bold`}>Create Account</Text>
            </TouchableOpacity>
          </Text>
        </View>
      </View>
    </KeyboardAvoidingView>
  );
}
