import { Image, ScrollView, StyleSheet, Text, View } from "react-native";

export default function App() {
  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Image
        source={require("./assets/image.png")}
        style={styles.logo}
      />

      <Text style={styles.title}>Clothing Demo 👋</Text>
      <Text style={styles.subtitle}>
        Web-only Expo app is working perfectly 🚀
      </Text>

      <View style={styles.card}>
        <Text style={styles.cardTitle}>👕 New Arrivals</Text>
        <Text>• T-Shirts</Text>
        <Text>• Hoodies</Text>
        <Text>• Sneakers</Text>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    alignItems: "center",
    justifyContent: "center",
    padding: 20
  },
  logo: {
    width: 120,
    height: 120,
    marginBottom: 20
  },
  title: {
    fontSize: 28,
    fontWeight: "bold"
  },
  subtitle: {
    fontSize: 16,
    marginVertical: 10,
    color: "#555"
  },
  card: {
    marginTop: 20,
    padding: 20,
    borderRadius: 10,
    backgroundColor: "#f2f2f2",
    width: "100%",
    maxWidth: 400
  },
  cardTitle: {
    fontSize: 18,
    fontWeight: "bold",
    marginBottom: 10
  }
});

