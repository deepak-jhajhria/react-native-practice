import { Stack } from "expo-router";
import React from "react";
import { StatusBar } from "react-native";

export default function RootLayout() {
  return (
    <React.Fragment>
      <StatusBar barStyle="default" />
      <Stack>
        <Stack.Screen name="items/[id]" options={{
          title: "value"
        }} />
        <Stack.Screen name="products/[category]/[productId]" options={{
          title: "Product",
          animation:"slide_from_bottom"
        }} />

      </Stack>
    </React.Fragment>);
}
