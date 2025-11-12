import { NativeStackScreenProps } from "@react-navigation/native-stack";
import React from "react";
import { Button, StatusBar, Text, View } from "react-native";
import styles from "../router-app/styles";
import { RootStackParamList } from "./router";

type Props = NativeStackScreenProps<RootStackParamList, "Home">;

export default function Home({ navigation }: Props) {
  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" />
      <Text>Tela Home</Text>
      <Button title="Ir para Settings" onPress={() => navigation.navigate("Settings")} />
        <Button title="Primeiro Item" onPress={() => navigation.navigate("Detalis", { title: "Primeiro Item"})} />
          <Button title="Segundo Item" onPress={() => navigation.navigate("Detalis", { title: "Segundo Item"})} />
            <Button title="Terceiro Item" onPress={() => navigation.navigate("Detalis", { title: "Terceiro Item"})} />
    </View>
  );
}
