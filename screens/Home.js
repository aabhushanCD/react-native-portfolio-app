import React from "react";
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  ScrollView,
  TouchableOpacity,
} from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import { Ionicons } from "@expo/vector-icons";

export default function Home({ navigation }) {
  return (
    <LinearGradient
      colors={["#0f172a", "#1e293b", "#0f172a"]}
      style={styles.gradient}
    >
      <SafeAreaView style={styles.container}>
        <ScrollView showsVerticalScrollIndicator={false}>
          {/* HERO SECTION */}
          <View style={styles.hero}>
            <Text style={styles.greeting}>Hello 👋</Text>
            <Text style={styles.name}>I’m Aabhushan</Text>
            <Text style={styles.role}>
              Full Stack Developer & Mobile App Builder
            </Text>

            <Text style={styles.description}>
              I build modern, scalable and high-performance web & mobile
              applications using React, React Native and Node.js.
            </Text>

            <View style={styles.buttonRow}>
              <TouchableOpacity
                style={styles.primaryBtn}
                onPress={() => navigation.navigate("Projects")}
              >
                <Text style={styles.primaryText}>View Projects</Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={styles.secondaryBtn}
                onPress={() => navigation.navigate("Contact")}
              >
                <Text style={styles.secondaryText}>Hire Me</Text>
              </TouchableOpacity>
            </View>
          </View>

          {/* TECH STACK */}
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Tech Stack</Text>

            <View style={styles.techGrid}>
              <TechItem icon="logo-react" name="React" />
              <TechItem icon="logo-react" name="React Native" />
              <TechItem icon="logo-nodejs" name="Node.js" />
              <TechItem icon="logo-javascript" name="JavaScript" />
              <TechItem icon="server-outline" name="MongoDB" />
              <TechItem icon="cloud-outline" name="Firebase" />
            </View>
          </View>

          {/* MISSION */}
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>My Mission</Text>
            <Text style={styles.missionText}>
              To craft elegant digital experiences that combine clean design,
              strong performance, and scalable architecture — helping businesses
              and individuals turn ideas into impactful products.
            </Text>
          </View>
        </ScrollView>
      </SafeAreaView>
    </LinearGradient>
  );
}

function TechItem({ icon, name }) {
  return (
    <View style={styles.techItem}>
      <Ionicons name={icon} size={24} color="#38bdf8" />
      <Text style={styles.techText}>{name}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  gradient: {
    flex: 1,
  },
  container: {
    flex: 1,
    paddingHorizontal: 25,
  },
  hero: {
    marginTop: 40,
    marginBottom: 50,
  },
  greeting: {
    fontSize: 16,
    color: "#94a3b8",
  },
  name: {
    fontSize: 36,
    fontWeight: "bold",
    color: "#ffffff",
    marginTop: 5,
  },
  role: {
    fontSize: 18,
    color: "#38bdf8",
    marginTop: 8,
    fontWeight: "600",
  },
  description: {
    fontSize: 15,
    color: "#cbd5e1",
    marginTop: 15,
    lineHeight: 24,
  },
  buttonRow: {
    flexDirection: "row",
    marginTop: 25,
  },
  primaryBtn: {
    backgroundColor: "#38bdf8",
    paddingVertical: 12,
    paddingHorizontal: 20,
    borderRadius: 12,
    marginRight: 15,
  },
  primaryText: {
    color: "#0f172a",
    fontWeight: "bold",
  },
  secondaryBtn: {
    borderWidth: 1,
    borderColor: "#38bdf8",
    paddingVertical: 12,
    paddingHorizontal: 20,
    borderRadius: 12,
  },
  secondaryText: {
    color: "#38bdf8",
    fontWeight: "bold",
  },
  section: {
    marginBottom: 50,
  },
  sectionTitle: {
    fontSize: 22,
    fontWeight: "bold",
    color: "#ffffff",
    marginBottom: 20,
  },
  techGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
  },
  techItem: {
    width: "48%",
    backgroundColor: "rgba(255,255,255,0.05)",
    padding: 15,
    borderRadius: 12,
    marginBottom: 15,
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
  },
  techText: {
    color: "#e2e8f0",
    fontSize: 14,
  },
  missionText: {
    color: "#cbd5e1",
    fontSize: 15,
    lineHeight: 24,
  },
});
