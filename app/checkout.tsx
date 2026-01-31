import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  FlatList,
  TouchableOpacity,
  StyleSheet,
  SafeAreaView,
  Alert,
  Image,
  TextInput,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
} from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { useRouter } from "expo-router";
import { db } from "@/firebase";
import { collection, addDoc, serverTimestamp } from "firebase/firestore";

interface CartItem {
  id: number;
  name: string;
  price: number;
  quantity: number;
  image: string;
  selectedSize?: string;
  selectedColor?: string;
}

export default function CheckoutPage() {
  const [cart, setCart] = useState<CartItem[]>([]);
  const [name, setName] = useState("");
  const [address, setAddress] = useState("");
  const [contact, setContact] = useState("");
  const router = useRouter();

  useEffect(() => {
    const loadCart = async () => {
      try {
        const json = await AsyncStorage.getItem("cart");
        if (json) setCart(JSON.parse(json));
      } catch (error) {
        console.error("Failed to load cart", error);
        Alert.alert("Error", "Failed to load your cart. Please try again.");
      }
    };
    loadCart();
  }, []);

  const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

  const handlePlaceOrder = async () => {
 if (cart.length === 0) {
    Alert.alert("Cart is empty", "Add some items before placing an order.");
    return;
  }

  if (!name || !address || !contact) {
    Alert.alert("Missing Info", "Please fill in all fields before placing order.");
    return;
  }

  try {
    // Save the order with customer info
    await addDoc(collection(db, "orders"), {
      cart,
      total,
      customer: {
        name,
        address,
        contact,
      },
      createdAt: serverTimestamp(),
      completed: false,
    });

    Alert.alert("Order Placed", "Your order has been sent to the supplier!");

    await AsyncStorage.removeItem("cart");
    setCart([]);
    setName("");
    setAddress("");
    setContact("");
    router.push("/");
  } catch (error) {
    console.error("Failed to place order", error);
    Alert.alert("Error", "Failed to place your order. Try again.");
  
    }

   
  };

  const renderItem = ({ item }: { item: CartItem }) => (
    <View style={styles.itemCard}>
      <View style={styles.itemDetails}>
        <Text style={styles.itemName}>{item.name}</Text>
        {item.selectedSize && <Text style={styles.itemDetail}>Size: {item.selectedSize}</Text>}
        {item.selectedColor && <Text style={styles.itemDetail}>Color: {item.selectedColor}</Text>}
        <Text style={styles.itemDetail}>Quantity: {item.quantity}</Text>
        <Text style={styles.itemPrice}>${(item.price * item.quantity).toFixed(2)}</Text>
      </View>
      <Image source={{ uri: item.image }} style={styles.itemImage} resizeMode="cover" />
    </View>
  );

  return (
    <SafeAreaView style={styles.container}>
      <KeyboardAvoidingView
        behavior={Platform.OS === "ios" ? "padding" : undefined}
        style={{ flex: 1 }}
      >
        <ScrollView
          contentContainerStyle={{ paddingBottom: 40 }}
          keyboardShouldPersistTaps="handled"
        >
          {/* Title */}
          <Text style={styles.title}>Checkout</Text>

          {/* User Info Form */}
          <TextInput
            placeholder="Name"
            placeholderTextColor="#888"
            value={name}
            onChangeText={setName}
            autoCapitalize="words"
            style={styles.input}
          />
          <TextInput
            placeholder="Address"
            placeholderTextColor="#888"
            value={address}
            onChangeText={setAddress}
            autoCapitalize="words"
            style={styles.input}
          />
          <TextInput
            placeholder="Contact Number"
            placeholderTextColor="#888"
            value={contact}
            onChangeText={setContact}
            autoCapitalize="characters"
            style={styles.input}
            keyboardType="phone-pad"
          />

          {/* Cart Items */}
          {cart.length === 0 ? (
            <Text style={styles.empty}>Your cart is empty.</Text>
          ) : (
            <FlatList
              data={cart}
              keyExtractor={(item, index) =>
                `${item.id}-${item.selectedSize}-${item.selectedColor}-${index}`
              }
              renderItem={renderItem}
              scrollEnabled={false} // let ScrollView handle scrolling
              contentContainerStyle={{ paddingBottom: 20 }}
            />
          )}

          {/* Summary */}
          {cart.length > 0 && (
            <View style={styles.summaryContainer}>
              <View style={styles.totalRow}>
                <Text style={styles.totalLabel}>Total</Text>
                <Text style={styles.totalValue}>${total.toFixed(2)}</Text>
              </View>
              <TouchableOpacity style={styles.placeOrderBtn} onPress={handlePlaceOrder}>
                <Text style={styles.placeOrderText}>Place Order</Text>
              </TouchableOpacity>
            </View>
          )}
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#000000ff" },
  title: { fontSize: 28, fontWeight: "700", margin: 20, color: "#ffffffff" },
  empty: { fontSize: 16, textAlign: "center", marginTop: 30, color: "#888" },
  input: {
    backgroundColor: "#fff",
    marginHorizontal: 16,
    marginBottom: 12,
    padding: 14,
    borderRadius: 10,
    fontSize: 16,
    color: "#000",
    borderWidth: 1,
    borderColor: "#ddd",
  },
  itemCard: {
    backgroundColor: "#fff",
    padding: 16,
    borderRadius: 12,
    marginHorizontal: 16,
    marginBottom: 12,
    flexDirection: "row",
    alignItems: "center",
    elevation: 3,
    shadowColor: "#000",
    shadowOpacity: 0.05,
    shadowRadius: 10,
    shadowOffset: { width: 0, height: 5 },
  },
  itemDetails: { flex: 0.7, paddingRight: 10 },
  itemImage: { flex: 0.3, width: "100%", height: 80, borderRadius: 8 },
  itemName: { fontSize: 16, fontWeight: "600", color: "#333" },
  itemDetail: { fontSize: 14, color: "#666", marginTop: 2 },
  itemPrice: { fontSize: 16, fontWeight: "700", color: "#000", marginTop: 4 },
  summaryContainer: {
    marginTop: 20,
    padding: 20,
    backgroundColor: "#fff",
    borderRadius: 16,
    marginHorizontal: 16,
    elevation: 3,
    shadowColor: "#000",
    shadowOpacity: 0.05,
    shadowRadius: 10,
    shadowOffset: { width: 0, height: 5 },
  },
  totalRow: { flexDirection: "row", justifyContent: "space-between", marginBottom: 20 },
  totalLabel: { fontSize: 18, fontWeight: "600", color: "#333" },
  totalValue: { fontSize: 18, fontWeight: "700", color: "#000" },
  placeOrderBtn: {
    backgroundColor: "#777777ff",
    paddingVertical: 14,
    borderRadius: 12,
    alignItems: "center",
  },
  placeOrderText: { color: "#000000ff", fontWeight: "700", fontSize: 16 },
});
