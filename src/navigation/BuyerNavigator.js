import React from "react";
import { createNativeStackNavigator } from "@react-navigation/native-stack";

import { colors } from "../constants/theme";
import BuyerTabs from "./BuyerTabs";
import ReceiptScreen from "../screens/buyer/ReceiptScreen";
import ProductDetailsScreen from "../screens/buyer/ProductDetailsScreen";
import NotificationsScreen from "../screens/buyer/NotificationsScreen";
import VisitStoreScreen from "../screens/buyer/VisitStoreScreen";
import ShopNowScreen from "../screens/buyer/ShopNowScreen";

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

export default function BuyerNavigator() {
  return (
    <Stack.Navigator screenOptions={screenHeaderOptions}>
      <Stack.Screen
        name="BuyerTabs"
        component={BuyerTabs}
        options={{ headerShown: false }}
      />
      <Stack.Screen
        name="Receipt"
        component={ReceiptScreen}
        options={{ title: "Order Receipt" }}
      />
      <Stack.Screen
        name="ProductDetails"
        component={ProductDetailsScreen}
        options={{ title: "Product Details" }}
      />
      <Stack.Screen
        name="Notifications"
        component={NotificationsScreen}
        options={{ title: "Notifications" }}
      />
      <Stack.Screen
        name="VisitStore"
        component={VisitStoreScreen}
        options={{ title: "Store Overview" }}
      />
      <Stack.Screen
        name="ShopNow"
        component={ShopNowScreen}
        options={{ title: "Shop Now" }}
      />
    </Stack.Navigator>
  );
}
