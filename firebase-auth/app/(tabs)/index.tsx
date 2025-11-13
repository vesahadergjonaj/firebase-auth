import React from "react";
import { View, Text, StyleSheet } from "react-native";
import GoogleLogin from "./GoogleLogin"; 
import { Colors } from "@/constants/theme";

export default function HomeScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Welcome</Text>
      <Text style={styles.subtitle}>Sign in to continue</Text>
      <View style={{ marginTop: 30 }}>
        <GoogleLogin /> {/* Logjika ekzistuese e Google sign-in */}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: Colors.light.background,
    paddingHorizontal: 20,
  },
  title: {
    fontSize: 32,
    fontWeight: "700",
    color: Colors.light.text,
  },
  subtitle: {
    fontSize: 16,
    color: Colors.light.tint,
    marginTop: 8,
  },
});