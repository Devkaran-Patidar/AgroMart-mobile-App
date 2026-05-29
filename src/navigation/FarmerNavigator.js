import React from "react";
import { createNativeStackNavigator } from "@react-navigation/native-stack";

import { colors } from "../constants/theme";
import FarmerTabs from "./FarmerTabs";
import EditProductScreen from "../screens/farmer/EditProductScreen";
import FarmerProductDetailsScreen from "../screens/farmer/FarmerProductDetailsScreen";
import FarmerEarningsScreen from "../screens/farmer/FarmerEarningsScreen";

const Stack = createNativeStackNavigator();

const screenHeaderOptions = {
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

export default function FarmerNavigator() {
  return (
    <Stack.Navigator screenOptions={screenHeaderOptions}>
      <Stack.Screen
        name="FarmerTabs"
        component={FarmerTabs}
        options={{ headerShown: false }}
      />
      <Stack.Screen
        name="EditProduct"
        component={EditProductScreen}
        options={{ title: "Edit Product" }}
      />
      <Stack.Screen
        name="FarmerProductDetails"
        component={FarmerProductDetailsScreen}
        options={{ title: "Product Details" }}
      />
      <Stack.Screen
        name="FarmerEarnings"
        component={FarmerEarningsScreen}
        options={{ title: "Farmer Earnings" }}
      />
    </Stack.Navigator>
  );
}
