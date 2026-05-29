import React from "react";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";

import { colors } from "../constants/theme";

import BuyerHomeScreen from "../screens/buyer/BuyerHomeScreen";
import ProductListScreen from "../screens/buyer/ProductListScreen";
import CartScreen from "../screens/buyer/CartScreen";
import OrderHistoryScreen from "../screens/buyer/OrderHistoryScreen";
import ProfileScreen from "../screens/shared/ProfileScreen";

const Tab = createBottomTabNavigator();

export default function BuyerTabs() {
  return (
    <Tab.Navigator
      screenOptions={{
        headerStyle: { backgroundColor: colors.surface },
        headerTintColor: colors.text,
        headerTitleStyle: { fontWeight: "700" },
        tabBarActiveTintColor: colors.primary,
      }}
    >
      <Tab.Screen name="Home" component={BuyerHomeScreen} options={{ title: "Buyer Home" }} />
      <Tab.Screen name="Products" component={ProductListScreen} options={{ title: "Browse Products" }} />
      <Tab.Screen name="Cart" component={CartScreen} />
      <Tab.Screen name="Orders" component={OrderHistoryScreen} options={{ title: "Order History" }} />
      <Tab.Screen name="Profile" component={ProfileScreen} />
    </Tab.Navigator>
  );
}