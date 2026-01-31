// app/about-us.js
import React from "react";
import { View, Text, StyleSheet, ScrollView } from "react-native";

export default function AboutUs() {
  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.title}>About Us</Text>
      <Text style={styles.paragraph}>
        Welcome to our app! We are dedicated to providing high-quality services
        that make your life easier and more connected.
      </Text>
      <Text style={styles.paragraph}>
        Our mission is to deliver innovative solutions with a focus on
        reliability, simplicity, and user satisfaction. We believe in building
        products that truly help people in their everyday lives.
      </Text>
      <Text style={styles.paragraph}>
        Thank you for choosing us — we’re excited to have you on this journey!
      </Text>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 20,
    backgroundColor: "#000000ff",
    flexGrow: 1,
    justifyContent: "center",
  },
  title: {
    fontSize: 28,
    fontWeight: "bold",
        color: "#ffffffff",
    marginBottom: 15,
    textAlign: "center",
  },
  paragraph: {
    fontSize: 16,
    color: "#ffffffff",
    marginBottom: 15,
    lineHeight: 22,
    textAlign: "center",
  },
});
