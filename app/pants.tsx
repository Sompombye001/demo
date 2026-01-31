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

interface Product {
  id: number;
  name: string;
  price: number;
  image: string;
}

interface CartItem extends Product {
  quantity: number;
  size: string;
  color: string;
}

const { width } = Dimensions.get("window");

export default function PantsPage() {
  const [cart, setCart] = useState<CartItem[]>([]);
  const [selectedSize, setSelectedSize] = useState<{ [key: number]: string }>({});
  const [selectedColor, setSelectedColor] = useState<{ [key: number]: string }>({});
  const router = useRouter();

  const sizes = ["Regular"];
  const colors = ["Black", ];

  const pants: Product[] = [
    { id: 22, name: "Classic Pants", price: 35, image: "https://via.placeholder.com/300x400" },
    { id: 23, name: "Sweat Pants", price: 50, image: "https://via.placeholder.com/300x400" },
    { id: 24, name: "Sporty Pants", price: 28, image: "https://via.placeholder.com/300x400" },
    { id: 25, name: "NBA Pants", price: 120, image: "https://via.placeholder.com/300x400" },
    { id: 26, name: "Eco Pants", price: 80, image: "https://via.placeholder.com/300x400" },
    { id: 27, name: "Coming Home Pants", price: 200, image: "https://via.placeholder.com/300x400" },
  ];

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

  const handleAddToCart = async (item: Product) => {
    const size = selectedSize[item.id];
    const color = selectedColor[item.id];

    if (!size || !color) {
      alert("Please select size and color before adding to cart");
      return;
    }

    try {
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

      <Text style={styles.subtitle}>Stylish & Comfortable Pants</Text>
      <Text style={styles.sectionTitle}>Shop Pants</Text>

      {/* Products */}
      <ScrollView contentContainerStyle={styles.main}>
        <View style={styles.grid}>
          {pants.map((item) => (
            <View key={item.id} style={styles.card}>
              <Image source={{ uri: item.image }} style={styles.productImage} />
              <View style={styles.cardContent}>
                <Text style={styles.productName}>{item.name}</Text>
                <Text style={styles.productPrice}>${item.price}</Text>

                {/* Size Selector */}
                 <Text style={styles.optionLabel}>Size:</Text>
                <View style={styles.selectorRow}>
                  {sizes.map((size) => (
                    <TouchableOpacity
                      key={size}
                      style={[
                        styles.selectorOption,
                        selectedSize[item.id] === size && styles.selectedOption,
                      ]}
                      onPress={() =>
                        setSelectedSize((prev) => ({ ...prev, [item.id]: size }))
                      }
                    >
                      <Text
                        style={[
                          styles.selectorText,
                          selectedSize[item.id] === size && styles.selectedText,
                        ]}
                      >
                        {size}
                      </Text>
                    </TouchableOpacity>
                  ))}
                </View>

                {/* Color Selector */}
                  <Text style={styles.optionLabel}>Color:</Text>
                <View style={styles.selectorRow}>
                  {colors.map((color) => (
                    <TouchableOpacity
                      key={color}
                      style={[
                        styles.selectorOption,
                        selectedColor[item.id] === color && styles.selectedOption,
                      ]}
                      onPress={() =>
                        setSelectedColor((prev) => ({ ...prev, [item.id]: color }))
                      }
                    >
                      <Text
                        style={[
                          styles.selectorText,
                          selectedColor[item.id] === color && styles.selectedText,
                        ]}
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
   sectionTitle: { fontSize: 20, fontWeight: "600", marginBottom: 15 },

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

  subtitle: {
    textAlign: "center",
    fontSize: 14,
    color: "#555",
    marginTop: 4,
    marginBottom: 12,
  },
   optionLabel: { marginTop: 8, fontWeight: "600", fontSize: 12 },

  main: { paddingHorizontal: 16, paddingBottom: 40 },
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

  selectorRow: {
    flexDirection: "row",
    flexWrap: "wrap",
    marginBottom: 8,
  },
  selectorOption: {
    borderWidth: 1,
    borderColor: "#aaa",
    borderRadius: 6,
    paddingVertical: 4,
    paddingHorizontal: 8,
    marginRight: 6,
    marginBottom: 6,
  },
  selectedOption: {
    backgroundColor: "#000",
    borderColor: "#000",
  },
  selectorText: { fontSize: 12, color: "#000" },
  selectedText: { color: "#fff" },

  button: {
    backgroundColor: "#000",
    paddingVertical: 10,
    borderRadius: 8,
    alignItems: "center",
    marginTop: 8,
  },
  buttonText: { color: "#fff", fontWeight: "bold" },
});
