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
import { KeyboardAwareScrollView } from "react-native-keyboard-aware-scroll-view";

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

export default function ShopNowPage() {
  const [cart, setCart] = useState<CartItem[]>([]);
  const [selectedSize, setSelectedSize] = useState<{ [key: number]: string }>({});
  const [selectedColor, setSelectedColor] = useState<{ [key: number]: string }>({});
  const router = useRouter();

  const mensProducts: Product[] = [
  { id: 6, name: "Formal Suit", price: 200, image: "https://via.placeholder.com/300x400" },
  { id: 19, name: "NBA Shirt", price: 120, image: "https://via.placeholder.com/300x400" },
  { id: 13, name: "Slim Glide Tracksuit", price: 35, image: "https://via.placeholder.com/300x400" },
  { id: 22, name: "Classic Pants", price: 35, image: "https://via.placeholder.com/300x400" },
  { id: 2, name: "Slim Fit Jeans", price: 50, image: "https://via.placeholder.com/300x400" },
  { id: 11, name: "Blouse", price: 45, image: "https://via.placeholder.com/300x400" },
  { id: 25, name: "NBA Pants", price: 120, image: "https://via.placeholder.com/300x400" },
  { id: 17, name: "Momentum Tracksuit", price: 80, image: "https://via.placeholder.com/300x400" },
  { id: 9, name: "Baggy Pants", price: 200, image: "https://via.placeholder.com/300x400" },
  { id: 8, name: "Crop Top", price: 80, image: "https://via.placeholder.com/300x400" },
  { id: 23, name: "Sweat Pants", price: 50, image: "https://via.placeholder.com/300x400" },
  { id: 3, name: "Casual Polo Shirt", price: 28, image: "https://via.placeholder.com/300x400" },
  { id: 5, name: "Sneakers", price: 80, image: "https://via.placeholder.com/300x400" },
  { id: 21, name: "Coming Shirt", price: 200, image: "https://via.placeholder.com/300x400" },
  { id: 1, name: "Classic White Shirt", price: 35, image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=200&q=70" },
  { id: 26, name: "Eco Pants", price: 80, image: "https://via.placeholder.com/300x400" },
  { id: 7, name: "Skirts", price: 120, image: "https://via.placeholder.com/300x400" },
  { id: 12, name: "Jumpsuit", price: 90, image: "https://via.placeholder.com/300x400" },
  { id: 16, name: "Agile Tracksuit", price: 120, image: "https://via.placeholder.com/300x400" },
  { id: 10, name: "Summer Dress", price: 60, image: "https://via.placeholder.com/300x400" },
  { id: 18, name: "Forzy Tracksuit", price: 200, image: "https://via.placeholder.com/300x400" },
  { id: 20, name: "Eco Shirt", price: 80, image: "https://via.placeholder.com/300x400" },
  { id: 24, name: "Sporty Pants", price: 28, image: "https://via.placeholder.com/300x400" },
  { id: 4, name: "Leather Jacket", price: 120, image: "https://via.placeholder.com/300x400" },
  { id: 15, name: "Casual Black Tracksuit", price: 28, image: "https://via.placeholder.com/300x400" },
  { id: 27, name: "Coming Home Pants", price: 200, image: "https://via.placeholder.com/300x400" },
  { id: 14, name: "Urban Flex Tracksuit", price: 50, image: "https://via.placeholder.com/300x400" }
  
  ];

  const sizes = ["S", "M", "L", "XL"];
  const colors = ["Black", "White", "Blue", "Red"];

  // Load cart from AsyncStorage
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

  // Add to cart
  const handleAddToCart = async (item: Product) => {
    try {
      const size = selectedSize[item.id];
      const color = selectedColor[item.id];

      if (!size || !color) {
        alert("Please select size and color before adding to cart.");
        return;
      }

      const existing = cart.find(
        (p) => p.id === item.id && p.size === size && p.color === color
      );

      let newCart: CartItem[];
      if (existing) {
        newCart = cart.map((p) =>
          p.id === item.id && p.size === size && p.color === color
            ? { ...p, quantity: p.quantity + 1 }
            : p
        );
      } else {
        newCart = [...cart, { ...item, size, color, quantity: 1 }];
      }

      setCart(newCart);
      await AsyncStorage.setItem("cart", JSON.stringify(newCart));
    } catch (error) {
      console.error("Failed to add to cart", error);
    }
  };

  return (
    <KeyboardAwareScrollView contentContainerStyle={{ flexGrow: 1 }} keyboardShouldPersistTaps="handled">
      <SafeAreaView style={styles.safeArea}>
        {/* Header */}
        <View style={styles.header}>
          <Text style={styles.title}>Clothify</Text>

          <TouchableOpacity style={styles.cartContainer} onPress={() => router.push("/cart")}>
            <Text style={styles.cartIcon}>🛒</Text>
            {cart.length > 0 && (
              <View style={styles.cartBadge}>
                <Text style={styles.cartBadgeText}>
                  {cart.reduce((sum, item) => sum + item.quantity, 0)}
                </Text>
              </View>
            )}
          </TouchableOpacity>
        </View>

        {/* Category buttons */}
        <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.categories}>
          <TouchableOpacity style={styles.categoryButton} onPress={() => router.push("/menshop")}>
            <Text style={styles.categoryButtonText}>Men</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.categoryButton} onPress={() => router.push("/womenshop")}>
            <Text style={styles.categoryButtonText}>Women</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.categoryButton} onPress={() => router.push("/tracksuits")}>
            <Text style={styles.categoryButtonText}>Tracksuits</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.categoryButton} onPress={() => router.push("/shirts")}>
            <Text style={styles.categoryButtonText}>Shirts</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.categoryButton} onPress={() => router.push("/pants")}>
            <Text style={styles.categoryButtonText}>Pants</Text>
          </TouchableOpacity>
        </ScrollView>

        <Text style={styles.subtitle}>Stylish & Comfortable Outfits</Text>

        <ScrollView contentContainerStyle={styles.main}>
          <Text style={styles.sectionTitle}>Shop Men’s Wear</Text>

          <View style={styles.grid}>
            {mensProducts.map((item) => (
              <View key={item.id} style={styles.card}>
                <Image source={{ uri: item.image }} style={styles.productImage} />
                <View style={styles.cardContent}>
                  <Text style={styles.productName}>{item.name}</Text>
                  <Text style={styles.productPrice}>${item.price}</Text>

                  {/* Size selector */}
                  <View style={{ flexDirection: "row", flexWrap: "wrap", marginBottom: 6 }}>
                    {sizes.map((size) => (
                      <TouchableOpacity
                        key={size}
                        style={{
                          padding: 6,
                          margin: 2,
                          borderWidth: 1,
                          borderColor: selectedSize[item.id] === size ? "#000" : "#ccc",
                          borderRadius: 6,
                          backgroundColor: selectedSize[item.id] === size ? "#000" : "#fff",
                        }}
                        onPress={() =>
                          setSelectedSize((prev) => ({ ...prev, [item.id]: size }))
                        }
                      >
                        <Text
                          style={{
                            color: selectedSize[item.id] === size ? "#fff" : "#000",
                            fontSize: 12,
                          }}
                        >
                          {size}
                        </Text>
                      </TouchableOpacity>
                    ))}
                  </View>

                  {/* Color selector */}
                  <View style={{ flexDirection: "row", flexWrap: "wrap", marginBottom: 10 }}>
                    {colors.map((color) => (
                      <TouchableOpacity
                        key={color}
                        style={{
                          padding: 6,
                          margin: 2,
                          borderWidth: 1,
                          borderColor: selectedColor[item.id] === color ? "#000" : "#ccc",
                          borderRadius: 6,
                          backgroundColor: selectedColor[item.id] === color ? "#000" : "#fff",
                        }}
                        onPress={() =>
                          setSelectedColor((prev) => ({ ...prev, [item.id]: color }))
                        }
                      >
                        <Text
                          style={{
                            color: selectedColor[item.id] === color ? "#fff" : "#000",
                            fontSize: 12,
                          }}
                        >
                          {color}
                        </Text>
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
            ))}
          </View>
        </ScrollView>
      </SafeAreaView>
    </KeyboardAwareScrollView>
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
  categories: { flexDirection: "row", paddingVertical: 10, paddingLeft: 16 },
  categoryButton: {
    backgroundColor: "#000",
    paddingHorizontal: 15,
    paddingVertical: 8,
    borderRadius: 20,
    marginRight: 10,
  },
  categoryButtonText: { color: "#fff", fontWeight: "bold" },
  subtitle: {
    textAlign: "center",
    fontSize: 14,
    color: "#555",
    marginTop: 8,
    marginBottom: 16,
  },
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
  button: {
    backgroundColor: "#000",
    paddingVertical: 10,
    borderRadius: 8,
    alignItems: "center",
  },
  buttonText: { color: "#fff", fontWeight: "bold" },
});
