import * as React from "react";
import { NavigationContainer } from "@react-navigation/native";
import { createDrawerNavigator } from "@react-navigation/drawer";
import { createStackNavigator } from "@react-navigation/stack";
import { Button } from "react-native";

import HomeScreen from "./HomeScreen";
import NotificationsScreen from "./NotificationsScreen";

const Drawer = createDrawerNavigator();
const Stack = createStackNavigator();

function HomeStack({ navigation }: { navigation: any }) {
  return (
    <Stack.Navigator>
      <Stack.Screen
        name="Home"
        component={HomeScreen}
        options={{
          title: "Trang chủ",
          headerLeft: () => (
            <Button title="☰" onPress={() => navigation.openDrawer()} />
          ),
        }}
      />
    </Stack.Navigator>
  );
}

function NotificationsStack({ navigation }: { navigation: any }) {
  return (
    <Stack.Navigator>
      <Stack.Screen
        name="Notifications"
        component={NotificationsScreen}
        options={{
          title: "Thông báo",
          headerLeft: () => (
            <Button title="☰" onPress={() => navigation.openDrawer()} />
          ),
        }}
      />
    </Stack.Navigator>
  );
}

// Drawer chính
export default function AppNavigator() {
  return (
    <NavigationContainer>
      <Drawer.Navigator
        initialRouteName="Home"
        screenOptions={{
          headerShown: false,
        }}
      >
        <Drawer.Screen
          name="Home"
          component={HomeStack}
          options={{ drawerLabel: "Home" }}
        />
        <Drawer.Screen
          name="Notifications"
          component={NotificationsStack}
          options={{ drawerLabel: "Notifications" }}
        />
      </Drawer.Navigator>
    </NavigationContainer>
  );
}
