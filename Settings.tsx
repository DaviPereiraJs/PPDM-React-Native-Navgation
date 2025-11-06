import React from "react";
import { View, Text, Button, StatusBar } from "react-native";
import styles from "./styles";
import { NativeStackScreenProps } from "@react-navigation/native-stack";
import { RootStackParamList } from "../router-app/router";

type Props = NativeStackScreenProps<RootStackParamList, "Settings">;

export default function Settings({ navigation }: Props) {
  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" />
      <Text>Tela Settings</Text>
      <Button title="Voltar para Home" onPress={() => navigation.navigate("Home")} />
    </View>
  );
}