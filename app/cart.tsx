import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  FlatList,
  TouchableOpacity,
  StyleSheet,
  SafeAreaView,
  Alert,
  LayoutAnimation,
  Platform,
  UIManager,
} from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { useRouter } from "expo-router";

interface CartItem {
  id: number;
  name: string;
  price: number;
  quantity: number;
  selectedSize?: string;
  selectedColor?: string;
}

export default function CartPage() {
  const [cart, setCart] = useState<CartItem[]>([]);
  const router = useRouter();

  // Enable LayoutAnimation on Android
  if (Platform.OS === "android" && UIManager.setLayoutAnimationEnabledExperimental) {
    UIManager.setLayoutAnimationEnabledExperimental(true);
  }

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

  const updateCart = async (newCart: CartItem[]) => {
    // Animate layout changes
    LayoutAnimation.configureNext(LayoutAnimation.Presets.easeInEaseOut);
    setCart(newCart);
    await AsyncStorage.setItem("cart", JSON.stringify(newCart));
  };

  const handleRemove = (item: CartItem) => {
    const newCart = cart.filter(
      (p) =>
        p.id !== item.id ||
        p.selectedSize !== item.selectedSize ||
        p.selectedColor !== item.selectedColor
    );
    updateCart(newCart);
  };

  const handleQuantityChange = (item: CartItem, delta: number) => {
    let newCart = cart.map((p) => {
      if (
        p.id === item.id &&
        p.selectedSize === item.selectedSize &&
        p.selectedColor === item.selectedColor
      ) {
        return { ...p, quantity: p.quantity + delta };
      }
      return p;
    });

    // Remove items with quantity <= 0
    newCart = newCart.filter((p) => p.quantity > 0);

    updateCart(newCart);
  };

  const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.title}>Your Cart</Text>
      {cart.length === 0 ? (
        <Text style={styles.empty}>Your cart is empty.</Text>
      ) : (
        <FlatList
          data={cart}
          keyExtractor={(item, index) =>
            `${item.id}-${item.selectedSize}-${item.selectedColor}-${index}`
          }
          renderItem={({ item }) => (
            <View style={styles.item}>
              <View style={{ flex: 1 }}>
                <Text style={styles.name}>{item.name}</Text>
                {item.selectedSize && <Text>Size: {item.selectedSize}</Text>}
                {item.selectedColor && <Text>Color: {item.selectedColor}</Text>}
                <View style={styles.quantityContainer}>
                  <TouchableOpacity
                    style={styles.qtyBtn}
                    onPress={() => handleQuantityChange(item, -1)}
                  >
                    <Text style={styles.qtyText}>–</Text>
                  </TouchableOpacity>
                  <Text style={styles.quantity}>{item.quantity}</Text>
                  <TouchableOpacity
                    style={styles.qtyBtn}
                    onPress={() => handleQuantityChange(item, 1)}
                  >
                    <Text style={styles.qtyText}>+</Text>
                  </TouchableOpacity>
                </View>
                <Text style={styles.price}>${item.price * item.quantity}</Text>
              </View>
              <TouchableOpacity style={styles.removeBtn} onPress={() => handleRemove(item)}>
                <Text style={styles.removeText}>Remove</Text>
              </TouchableOpacity>
            </View>
          )}
        />
      )}
      {cart.length > 0 && (
        <View style={styles.totalContainer}>
          <Text style={styles.totalText}>Total: ${total}</Text>
          <TouchableOpacity style={styles.checkoutBtn} onPress={() => router.push("/checkout")}>
            <Text style={styles.checkoutText}>Checkout</Text>
          </TouchableOpacity>
        </View>
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16, backgroundColor: "#000000ff" },
  title: { fontSize: 24, fontWeight: "bold", marginBottom: 16 ,color: "#ffffffff",},
  empty: { fontSize: 16, textAlign: "center", marginTop: 50 },
  item: {
    flexDirection: "row",
    justifyContent: "space-between",
    backgroundColor: "#d8d8d8ff",
    padding: 12,
    borderRadius: 8,
    marginBottom: 12,
    elevation: 2,
  },
  name: { fontSize: 16, fontWeight: "bold" },
  price: { marginTop: 4, fontWeight: "600" },
  removeBtn: { justifyContent: "center", paddingHorizontal: 8 },
  removeText: { color: "red", fontWeight: "bold" },
  totalContainer: { padding: 16, borderTopWidth: 1, borderTopColor: "#ccc", marginTop: 16 },
  totalText: { fontSize: 18, fontWeight: "bold", marginBottom: 12 },
  checkoutBtn: { backgroundColor: "#d8d8d8ff", paddingVertical: 12, borderRadius: 8, alignItems: "center" },
  checkoutText: { color: "#000000ff", fontWeight: "bold", fontSize: 16 },
  quantityContainer: { flexDirection: "row", alignItems: "center", marginTop: 8 },
  qtyBtn: { borderWidth: 1, borderColor: "#ccc", paddingHorizontal: 8, paddingVertical: 4, borderRadius: 4 },
  qtyText: { fontSize: 18, fontWeight: "bold" },
  quantity: { marginHorizontal: 12, fontSize: 16 },
});
