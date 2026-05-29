import React from "react";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";

import { colors } from "../constants/theme";

import FarmerHomeScreen from "../screens/farmer/FarmerHomeScreen";
import MyProductsScreen from "../screens/farmer/MyProductsScreen";
import AddProductScreen from "../screens/farmer/AddProductScreen";
import FarmerOrdersScreen from "../screens/farmer/FarmerOrdersScreen";
import ProfileScreen from "../screens/shared/ProfileScreen";

const Tab = createBottomTabNavigator();

export default function FarmerTabs() {
  return (
    <Tab.Navigator
      screenOptions={{
        headerStyle: { backgroundColor: colors.surface },
        headerTintColor: colors.text,
        headerTitleStyle: { fontWeight: "700" },
        tabBarActiveTintColor: colors.primary,
      }}
    >
      <Tab.Screen name="Home" component={FarmerHomeScreen} options={{ title: "Farmer Home" }} />
      <Tab.Screen name="MyProducts" component={MyProductsScreen} options={{ title: "My Products" }} />
      <Tab.Screen name="AddProduct" component={AddProductScreen} options={{ title: "Add Product" }} />
      <Tab.Screen name="Orders" component={FarmerOrdersScreen} options={{ title: "Farmer Orders" }} />
      <Tab.Screen name="Profile" component={ProfileScreen} />
    </Tab.Navigator>
  );
}