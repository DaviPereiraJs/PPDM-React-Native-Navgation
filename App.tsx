import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import * as React from "react";
import Home from "./Home";
import Settings from "../router-app/Settings";
import { RootStackParamList } from "./router";
import Details from "./Detalis";


const Stack = createNativeStackNavigator<RootStackParamList>();

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator initialRouteName="Home">
        <Stack.Screen name="Home" component={Home} />
        <Stack.Screen name="Settings" component={Settings} />
        <Stack.Screen name="Detalis" component={Details} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}

