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
  sizes?: string[];
  colors?: string[];
}

// Cart item type
interface CartItem extends Product {
  quantity: number;
  selectedSize?: string;
  selectedColor?: string;
}

const { width } = Dimensions.get("window");

export default function WomensWearPage() {
  const [cart, setCart] = useState<CartItem[]>([]);
  const router = useRouter();

  const womensProducts: Product[] = [
    {
      id: 7,
      name: "Skirts",
      price: 120,
      image: "https://via.placeholder.com/300x400",
      sizes: ["S", "M", "L"],
     
    },
    {
      id: 8,
      name: "Crop Top",
      price: 80,
      image: "https://via.placeholder.com/300x400",
      sizes: ["S", "M", "L"],
   
    },
    {
      id: 9,
      name: "Baggy Pants",
      price: 200,
      image: "https://via.placeholder.com/300x400",
      sizes: ["S", "M", "L"],
 
    },
    {
      id: 10,
      name: "Summer Dress",
      price: 60,
      image: "https://via.placeholder.com/300x400",
      sizes: ["S", "M", "L"],
      
    },
    {
      id: 11,
      name: "Blouse",
      price: 45,
      image: "https://via.placeholder.com/300x400",
      sizes: ["S", "M", "L"],
      
    },
    {
      id: 12,
      name: "Jumpsuit",
      price: 90,
      image: "https://via.placeholder.com/300x400",
      sizes: ["S", "M", "L"],
     
    },
  ];

  // Load cart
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

  // Add to cart with size & color
  const handleAddToCart = async (
    item: Product,
    selectedSize?: string,
    selectedColor?: string
  ) => {
    if (!selectedSize ) {
      alert("Please select size and color first!");
      return;
    }

    try {
      const existing = cart.find(
        (p) => p.id === item.id && p.selectedSize === selectedSize && p.selectedColor === selectedColor
      );
      let newCart: CartItem[];
      if (existing) {
        newCart = cart.map((p) =>
          p.id === item.id && p.selectedSize === selectedSize && p.selectedColor === selectedColor
            ? { ...p, quantity: p.quantity + 1 }
            : p
        );
      } else {
        newCart = [...cart, { ...item, quantity: 1, selectedSize, selectedColor }];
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

      <Text style={styles.subtitle}>Stylish & Comfortable Outfits</Text>

      <ScrollView contentContainerStyle={styles.main}>
        <Text style={styles.sectionTitle}>Shop Women’s Wear</Text>
        <View style={styles.grid}>
          {womensProducts.map((item) => {
            const [selectedSize, setSelectedSize] = useState<string>();
            const [selectedColor, setSelectedColor] = useState<string>();

            return (
              <View key={item.id} style={styles.card}>
                <Image source={{ uri: item.image }} style={styles.productImage} />
                <View style={styles.cardContent}>
                  <Text style={styles.productName}>{item.name}</Text>
                  <Text style={styles.productPrice}>${item.price}</Text>

                  {/* Size Selector */}
                  <Text style={styles.selectorLabel}>Size:</Text>
                  <View style={styles.optionsRow}>
                    {item.sizes?.map((size) => (
                      <TouchableOpacity
                        key={size}
                        style={[
                          styles.optionButton,
                          selectedSize === size && styles.optionSelected,
                        ]}
                        onPress={() => setSelectedSize(size)}
                      >
                        <Text>{size}</Text>
                      </TouchableOpacity>
                    ))}
                  </View>

                

                  <TouchableOpacity
                    style={styles.button}
                    onPress={() => handleAddToCart(item, selectedSize, selectedColor)}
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
  subtitle: { textAlign: "center", fontSize: 14, color: "#555", marginTop: 8, marginBottom: 16 },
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
  selectorLabel: { fontSize: 12, fontWeight: "bold", marginTop: 8, marginBottom: 4 },
  optionsRow: { flexDirection: "row", flexWrap: "wrap", marginBottom: 8 },
  optionButton: {
    paddingVertical: 4,
    paddingHorizontal: 8,
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 6,
    marginRight: 6,
    marginBottom: 6,
  },
  optionSelected: { backgroundColor: "#ddd", borderColor: "#000" },
  button: {
    backgroundColor: "#000",
    paddingVertical: 10,
    borderRadius: 8,
    alignItems: "center",
    marginTop: 10,
  },
  buttonText: { color: "#fff", fontWeight: "bold" },
});
