import React, { useState, useEffect } from "react";
import {
  View,
  Text,
  Image,
  TouchableOpacity,
  ScrollView,
  StyleSheet,
  SafeAreaView,
  Dimensions,
} from "react-native";
import { useRouter } from "expo-router";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { MaterialIcons } from "@expo/vector-icons";

// Product type
interface Product {
  id: number;
  name: string;
  price: number;
  image: string;
}

// Cart item type
interface CartItem extends Product {
  quantity: number;
  size: string;
  color: string;
}

const { width } = Dimensions.get("window");

export default function TracksuitsPage() {
  const [cart, setCart] = useState<CartItem[]>([]);
  const router = useRouter();

  const tracksuits: Product[] = [
    { id: 13, name: "Slim Glide Tracksuit", price: 35, image: "https://via.placeholder.com/300x400" },
    { id: 14, name: "Urban Flex Tracksuit", price: 50, image: "https://via.placeholder.com/300x400" },
    { id: 15, name: "Casual Black Tracksuit", price: 28, image: "https://via.placeholder.com/300x400" },
    { id: 16, name: "Agile Tracksuit", price: 120, image: "https://via.placeholder.com/300x400" },
  ];

  // Options
  const sizes = ["S", "M", "L", "XL"];
  const colors = ["Black", "Gray", "Blue"];

  // Track selected options per product
  const [selectedOptions, setSelectedOptions] = useState<{ [key: number]: { size: string; color: string } }>({});

  useEffect(() => {
    const loadCart = async () => {
      try {
        const json = await AsyncStorage.getItem("cart");
        if (json) setCart(JSON.parse(json));
      } catch (error) {
        console.error("Failed to load cart", error);
      }
    };
    loadCart();
  }, []);

  const handleSelectOption = (productId: number, key: "size" | "color", value: string) => {
    setSelectedOptions((prev) => ({
      ...prev,
      [productId]: {
        ...prev[productId],
        [key]: value,
      },
    }));
  };

  const handleAddToCart = async (item: Product) => {
    try {
      const selected = selectedOptions[item.id];
      if (!selected?.size || !selected?.color) {
        alert("Please select size and color first!");
        return;
      }

      const existing = cart.find(
        (p) => p.id === item.id && p.size === selected.size && p.color === selected.color
      );

      let newCart: CartItem[];
      if (existing) {
        newCart = cart.map((p) =>
          p.id === item.id && p.size === selected.size && p.color === selected.color
            ? { ...p, quantity: p.quantity + 1 }
            : p
        );
      } else {
        newCart = [...cart, { ...item, quantity: 1, ...selected }];
      }

      setCart(newCart);
      await AsyncStorage.setItem("cart", JSON.stringify(newCart));
    } catch (error) {
      console.error("Failed to add to cart", error);
    }
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      {/* Header */}
      <View style={styles.header}>
   <TouchableOpacity onPress={() => router.push('/')}>
           <Text style={styles.title}>Clothify</Text>
           </TouchableOpacity>
        <TouchableOpacity style={styles.cartContainer} onPress={() => router.push("/cart")}>
               <MaterialIcons name="local-mall" size={40} color="#ffffffff" />
          {cart.length > 0 && (
            <View style={styles.cartBadge}>
              <Text style={styles.cartBadgeText}>
                {cart.reduce((sum, item) => sum + item.quantity, 0)}
              </Text>
            </View>
          )}
        </TouchableOpacity>
      </View>

      <ScrollView contentContainerStyle={styles.main}>
         <Text style={styles.subtitle}>Stylish & Comfortable Outfits</Text>
        <Text style={styles.sectionTitle}>Shop Tracksuits</Text>
        <View style={styles.grid}>
          {tracksuits.map((item) => {
            const selected = selectedOptions[item.id] || {};
            return (
              <View key={item.id} style={styles.card}>
                <Image source={{ uri: item.image }} style={styles.productImage} />
                <View style={styles.cardContent}>
                  <Text style={styles.productName}>{item.name}</Text>
                  <Text style={styles.productPrice}>${item.price}</Text>

                  {/* Sizes */}
                  <Text style={styles.optionLabel}>Size:</Text>
                  <View style={styles.optionRow}>
                    {sizes.map((size) => (
                      <TouchableOpacity
                        key={size}
                        style={[
                          styles.optionButton,
                          selected.size === size && styles.optionButtonSelected,
                        ]}
                        onPress={() => handleSelectOption(item.id, "size", size)}
                      >
                        <Text style={styles.optionText}>{size}</Text>
                      </TouchableOpacity>
                    ))}
                  </View>

                  {/* Colors */}
                  <Text style={styles.optionLabel}>Color:</Text>
                  <View style={styles.optionRow}>
                    {colors.map((color) => (
                      <TouchableOpacity
                        key={color}
                        style={[
                          styles.optionButton,
                          selected.color === color && styles.optionButtonSelected,
                        ]}
                        onPress={() => handleSelectOption(item.id, "color", color)}
                      >
                        <Text style={styles.optionText}>{color}</Text>
                      </TouchableOpacity>
                    ))}
                  </View>

                  <TouchableOpacity
                    style={styles.button}
                    onPress={() => handleAddToCart(item)}
                  >
                    <Text style={styles.buttonText}>Add to Cart</Text>
                  </TouchableOpacity>
                </View>
              </View>
            );
          })}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: "#F7F9FC" },
  header: {
    backgroundColor: "#000",
    padding: 16,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
   subtitle: {
    textAlign: "center",
    fontSize: 14,
    color: "#555",
    marginTop: 4,
    marginBottom: 12,
  },
  title: { fontSize: 22, fontWeight: "bold", color: "#fff" },
  cartContainer: { position: "relative", padding: 5 },
  cartIcon: { fontSize: 28, color: "#fff" },
  cartBadge: {
    position: "absolute",
    top: -4,
    right: -4,
    backgroundColor: "red",
    borderRadius: 8,
    width: 18,
    height: 18,
    justifyContent: "center",
    alignItems: "center",
  },
  cartBadgeText: { color: "#fff", fontSize: 10, fontWeight: "bold" },
  main: { paddingHorizontal: 16, paddingBottom: 40 },
  sectionTitle: { fontSize: 20, fontWeight: "600", marginBottom: 15 },
  grid: { flexDirection: "row", flexWrap: "wrap", justifyContent: "space-between" },
  card: {
    backgroundColor: "#fff",
    borderRadius: 12,
    overflow: "hidden",
    marginBottom: 20,
    width: "48%",
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowRadius: 6,
    elevation: 3,
  },
  productImage: { width: "100%", height: 200, resizeMode: "cover" },
  cardContent: { padding: 12 },
  productName: { fontSize: 16, fontWeight: "bold", marginBottom: 4 },
  productPrice: { fontSize: 14, color: "#555", marginBottom: 10 },
  optionLabel: { marginTop: 8, fontWeight: "600", fontSize: 12 },
  optionRow: { flexDirection: "row", flexWrap: "wrap", marginVertical: 4 },
  optionButton: {
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 6,
    paddingVertical: 4,
    paddingHorizontal: 8,
    marginRight: 6,
    marginBottom: 6,
  },
  optionButtonSelected: { backgroundColor: "#000", borderColor: "#000" },
  optionText: { color: "#000", fontSize: 12 },
  button: {
    backgroundColor: "#000",
    paddingVertical: 10,
    borderRadius: 8,
    alignItems: "center",
    marginTop: 10,
  },
  buttonText: { color: "#fff", fontWeight: "bold" },
});
