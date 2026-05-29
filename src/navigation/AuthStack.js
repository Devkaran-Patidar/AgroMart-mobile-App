import React from "react";
import { createNativeStackNavigator } from "@react-navigation/native-stack";

import { colors } from "../constants/theme";
import LoginScreen from "../screens/auth/LoginScreen";
import RegisterScreen from "../screens/auth/RegisterScreen";
import ForgotPasswordScreen from "../screens/auth/ForgotPasswordScreen";
import ResetPasswordScreen from "../screens/auth/ResetPasswordScreen";
import WelcomeScreen from "../screens/auth/WelcomeScreen";

import AboutScreen from "../screens/home/AboutScreen";
import FeaturesScreen from "../screens/home/FeaturesScreen";
import ProductLandingScreen from "../screens/home/ProductLandingScreen";
import ContactScreen from "../screens/home/ContactScreen";
import ContactFormScreen from "../screens/home/ContactFormScreen";

const Stack = createNativeStackNavigator();

const authHeaderOptions = {
  headerStyle: {
    backgroundColor: colors.surface,
  },
  headerTintColor: colors.text,
  headerTitleStyle: {
    fontWeight: "700",
  },
  headerShadowVisible: false,
  contentStyle: {
    backgroundColor: colors.background,
  },
};

export default function AuthStack() {
  return (
    <Stack.Navigator initialRouteName="Welcome">
      <Stack.Screen name="Welcome" component={WelcomeScreen} options={{ headerShown: false }} />
      <Stack.Screen name="Login" component={LoginScreen} options={{ ...authHeaderOptions, title: "Sign In" }} />
      <Stack.Screen name="Register" component={RegisterScreen} options={{ ...authHeaderOptions, title: "Create Account" }} />
      <Stack.Screen
        name="ForgotPassword"
        component={ForgotPasswordScreen}
        options={{ ...authHeaderOptions, title: "Reset Access" }}
      />
      <Stack.Screen
        name="ResetPassword"
        component={ResetPasswordScreen}
        options={{ ...authHeaderOptions, title: "Set New Password" }}
      />
      <Stack.Screen name="About" component={AboutScreen} options={{ ...authHeaderOptions, title: "About Us" }} />
      <Stack.Screen name="Features" component={FeaturesScreen} options={{ ...authHeaderOptions, title: "Key Features" }} />
      <Stack.Screen name="ProductLanding" component={ProductLandingScreen} options={{ ...authHeaderOptions, title: "Our Products" }} />
      <Stack.Screen name="Contact" component={ContactScreen} options={{ ...authHeaderOptions, title: "Contact Us" }} />
      <Stack.Screen name="ContactForm" component={ContactFormScreen} options={{ ...authHeaderOptions, title: "Send Message" }} />
    </Stack.Navigator>
  );
}