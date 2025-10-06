import React from "react";
import { NavigationContainer } from "@react-navigation/native";
import { createStackNavigator } from "@react-navigation/stack";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";

import HomeScreen from "./HomeScreen";
import DetailsScreen from "./DetailsScreen";
import FeedStackNavigator from "./FeedStackNavigator";
import MessagesScreen from "./MessagesScreen";

const Tab = createBottomTabNavigator();
const Stack = createStackNavigator();

export default function AppNavigator() {
  return (
    <NavigationContainer>
      <Stack.Navigator initialRouteName="Home">
        <Stack.Screen name="Home" component={HomeScreen} />
        <Stack.Screen name="Details" component={DetailsScreen} />
      </Stack.Navigator>

      <Tab.Navigator>
        <Tab.Screen
          name="Feed"
          component={FeedStackNavigator}
          options={{ title: "Bảng tin" }}
        />
        <Tab.Screen
          name="Messages"
          component={MessagesScreen}
          options={{ title: "Tin nhắn" }}
        />
      </Tab.Navigator>
    </NavigationContainer>
  );
}
