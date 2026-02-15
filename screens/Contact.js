import React from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Linking,
  SafeAreaView,
} from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import { Ionicons } from "@expo/vector-icons";

export default function Contact() {
  return (
    <LinearGradient
      colors={["#0f172a", "#1e293b", "#0f172a"]}
      style={styles.gradient}
    >
      <SafeAreaView style={styles.container}>
        <Text style={styles.heading}>Let’s Connect</Text>
        <Text style={styles.subheading}>
          Open to collaborations, freelance & opportunities.
        </Text>

        <View style={styles.card}>
          <ContactButton
            icon="mail-outline"
            title="Email Me"
            onPress={() => Linking.openURL("mailto:aabhushan@example.com")}
          />

          <ContactButton
            icon="logo-linkedin"
            title="LinkedIn"
            onPress={() => Linking.openURL("https://linkedin.com")}
          />

          <ContactButton
            icon="logo-github"
            title="GitHub"
            onPress={() => Linking.openURL("https://github.com")}
          />
        </View>
      </SafeAreaView>
    </LinearGradient>
  );
}

function ContactButton({ icon, title, onPress }) {
  return (
    <TouchableOpacity
      style={styles.button}
      activeOpacity={0.8}
      onPress={onPress}
    >
      <Ionicons name={icon} size={22} color="#0f172a" />
      <Text style={styles.buttonText}>{title}</Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  gradient: {
    flex: 1,
  },
  container: {
    flex: 1,
    justifyContent: "center",
    paddingHorizontal: 25,
  },
  heading: {
    fontSize: 32,
    fontWeight: "bold",
    color: "#ffffff",
    textAlign: "center",
  },
  subheading: {
    fontSize: 15,
    color: "#94a3b8",
    textAlign: "center",
    marginTop: 10,
    marginBottom: 40,
  },
  card: {
    backgroundColor: "rgba(255,255,255,0.05)",
    padding: 25,
    borderRadius: 20,
  },
  button: {
    backgroundColor: "#38bdf8",
    paddingVertical: 16,
    borderRadius: 14,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 18,
    gap: 10,
  },
  buttonText: {
    color: "#0f172a",
    fontSize: 16,
    fontWeight: "bold",
    letterSpacing: 1,
  },
});
