import React from "react";
import HomeScreen from "../home/HomeScreen";

export default function WelcomeScreen({ navigation }) {
  return (
    <HomeScreen
      onPrimaryAction={() => navigation.navigate("Register")}
      onSecondaryAction={() => navigation.navigate("Login")}
    />
  );
}