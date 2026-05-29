import React from "react";
import { createNativeStackNavigator } from "@react-navigation/native-stack";

import { useAuth } from "../context/AuthContext";
import AuthStack from "./AuthStack";
import BuyerTabs from "./BuyerTabs";
import FarmerTabs from "./FarmerTabs";

const Stack = createNativeStackNavigator();

export default function RootNavigator() {
  const { isSignedIn, role } = useAuth();

  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      {isSignedIn ? (
        role === "farmer" ? (
          <Stack.Screen name="FarmerApp" component={FarmerTabs} />
        ) : (
          <Stack.Screen name="BuyerApp" component={BuyerTabs} />
        )
      ) : (
        <Stack.Screen name="Auth" component={AuthStack} />
      )}
    </Stack.Navigator>
  );
}

