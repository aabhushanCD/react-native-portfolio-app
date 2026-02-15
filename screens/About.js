import React from "react";
import { View, Text, StyleSheet, SafeAreaView, ScrollView } from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import { Ionicons } from "@expo/vector-icons";

export default function About() {
  return (
    <LinearGradient
      colors={["#0f172a", "#1e293b", "#0f172a"]}
      style={styles.gradient}
    >
      <SafeAreaView style={styles.container}>
        <ScrollView showsVerticalScrollIndicator={false}>
          <Text style={styles.heading}>About Me</Text>
          <Text style={styles.subheading}>
            Passionate Developer • Problem Solver • Tech Enthusiast
          </Text>

          <View style={styles.card}>
            <View style={styles.iconWrapper}>
              <Ionicons name="code-slash-outline" size={28} color="#38bdf8" />
            </View>

            <Text style={styles.text}>
              Hi! I’m Aabhushan, a full stack developer who loves building
              powerful web and mobile applications. I enjoy transforming ideas
              into real-world digital experiences.
            </Text>

            <Text style={styles.text}>
              I’m passionate about writing clean, efficient, and scalable code.
              My goal is to create applications that are not just functional,
              but also beautiful and user-friendly.
            </Text>
          </View>

          <View style={styles.statsContainer}>
            <View style={styles.statBox}>
              <Text style={styles.statNumber}>2+</Text>
              <Text style={styles.statLabel}>Years Learning</Text>
            </View>

            <View style={styles.statBox}>
              <Text style={styles.statNumber}>15+</Text>
              <Text style={styles.statLabel}>Projects Built</Text>
            </View>

            <View style={styles.statBox}>
              <Text style={styles.statNumber}>∞</Text>
              <Text style={styles.statLabel}>Passion</Text>
            </View>
          </View>
        </ScrollView>
      </SafeAreaView>
    </LinearGradient>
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
  heading: {
    fontSize: 32,
    fontWeight: "bold",
    color: "#ffffff",
    textAlign: "center",
    marginTop: 20,
  },
  subheading: {
    fontSize: 14,
    color: "#94a3b8",
    textAlign: "center",
    marginTop: 8,
    marginBottom: 40,
  },
  card: {
    backgroundColor: "rgba(255,255,255,0.05)",
    padding: 25,
    borderRadius: 20,
    marginBottom: 40,
  },
  iconWrapper: {
    alignItems: "center",
    marginBottom: 15,
  },
  text: {
    color: "#e2e8f0",
    fontSize: 16,
    lineHeight: 26,
    marginBottom: 15,
  },
  statsContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 50,
  },
  statBox: {
    backgroundColor: "#38bdf8",
    flex: 1,
    marginHorizontal: 5,
    paddingVertical: 20,
    borderRadius: 15,
    alignItems: "center",
  },
  statNumber: {
    fontSize: 22,
    fontWeight: "bold",
    color: "#0f172a",
  },
  statLabel: {
    fontSize: 12,
    color: "#0f172a",
    marginTop: 5,
  },
});
