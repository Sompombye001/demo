import React, { useState, useEffect } from "react";
import {
  View,
  Text,
  Image,
  TouchableOpacity,
  StyleSheet,
  SafeAreaView,
  Dimensions,
  FlatList,
} from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { useRouter } from "expo-router";
import { MaterialIcons } from "@expo/vector-icons";


interface Product {
  id: number;
  name: string;
  price: number;
  image: string;
  sizes?: string[];
  colors?: string[];
}

interface CartItem extends Product {
  quantity: number;
  selectedSize?: string;
  selectedColor?: string;
}

const { width } = Dimensions.get("window");
const CARD_MARGIN = 8;
const NUM_COLUMNS = 2;
const CARD_WIDTH = (width - CARD_MARGIN * (NUM_COLUMNS * 2) - 16) / NUM_COLUMNS; // 16 for padding

export default function MensWearPage() {
  const [cart, setCart] = useState<CartItem[]>([]);
  const [selection, setSelection] = useState<{ [key: number]: { size?: string; color?: string } }>({});
  const router = useRouter();

  const mensProducts: Product[] = [
    { id: 1, name: "Classic White Shirt", price: 35, image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=200&q=70", sizes:["S","M","L"],colors:["White","Black"]  },
  { id: 2, name: "Slim Fit Jeans", price: 50, image: "https://images.unsplash.com/photo-1555689502-c4b22d76c56f?auto=format&fit=crop&w=200&q=70", sizes:["S","M","L"], colors:["White","Black"] },
  { id: 3, name: "Casual Polo Shirt", price: 28, image: "https://images.unsplash.com/photo-1625910513399-c9fcba54338c?auto=format&fit=crop&w=200&q=70", sizes:["S","M","L"], colors:["White","Black"] },
  { id: 4, name: "Audere Hoodie", price: 120, image: "https://images.unsplash.com/photo-1615397587950-3cbb55f95b77?auto=format&fit=crop&w=200&q=70", sizes:["S","M","L"], colors:["White","Black"] },
  { id: 5, name: "Nike Air Force 1", price: 80, image: "https://images.unsplash.com/photo-1600269452121-4f2416e55c28??auto=format&fit=crop&w=200&q=70", sizes:["S","M","L"], colors:["White","Black"] },
  { id: 6, name: "Socks", price: 200, image: "https://images.unsplash.com/photo-1640026199235-c24aa417b552??auto=format&fit=crop&w=200&q=70", sizes:["Regular"], colors:["White","Black"] },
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
    const selected = selection[item.id];
    if (!selected?.size ) {
      alert("Please select a size and color");
      return;
    }

    const existing = cart.find(
      (p) => p.id === item.id && p.selectedSize === selected.size && p.selectedColor === selected.color
    );

    let newCart: CartItem[];
    if (existing) {
      newCart = cart.map((p) =>
        p.id === item.id && p.selectedSize === selected.size && p.selectedColor === selected.color
          ? { ...p, quantity: p.quantity + 1 }
          : p
      );
    } else {
      newCart = [...cart, { ...item, quantity: 1, selectedSize: selected.size, selectedColor: selected.color }];
    }

    setCart(newCart);
    await AsyncStorage.setItem("cart", JSON.stringify(newCart));
  };

  const renderProduct = ({ item }: { item: Product }) => {
    const selected = selection[item.id] || {};
    return (
      <View style={[styles.card, { width: CARD_WIDTH }]}>
        <Image source={{ uri: item.image }} style={styles.productImage} />
        <View style={styles.cardContent}>
          <Text style={styles.productName}>{item.name}</Text>
          <Text style={styles.productPrice}>${item.price}</Text>

          <Text style={styles.optionLabel}>Size:</Text>
          <View style={styles.optionsContainer}>
            {item.sizes?.map((size) => (
              <TouchableOpacity
                key={size}
                style={[styles.optionButton, selected.size === size && styles.optionButtonSelected]}
                onPress={() => setSelection((prev) => ({ ...prev, [item.id]: { ...selected, size } }))}
              >
                <Text style={[styles.optionText, selected.size === size && styles.optionTextSelected]}>{size}</Text>
              </TouchableOpacity>
            ))}
          </View>

          <Text style={styles.optionLabel}>Color:</Text>
          <View style={styles.optionsContainer}>
            {item.colors?.map((color) => (
              <TouchableOpacity
                key={color}
                style={[styles.optionButton, selected.color === color && styles.optionButtonSelected]}
                onPress={() => setSelection((prev) => ({ ...prev, [item.id]: { ...selected, color } }))}
              >
                <Text style={[styles.optionText, selected.color === color && styles.optionTextSelected]}>{color}</Text>
              </TouchableOpacity>
            ))}
          </View>

          <TouchableOpacity style={styles.button} onPress={() => handleAddToCart(item)}>
            <Text style={styles.buttonText}>Add to Cart</Text>
          </TouchableOpacity>
        </View>
      </View>
    );
  };

  return (
    
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.header}>
        
        <TouchableOpacity onPress={() => router.push('/')}>
        <Text style={styles.title}>Clothify</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.cartContainer} onPress={() => router.push("/cart")}>
         <MaterialIcons name="local-mall" size={40} color="#ffffffff" />
          {cart.length > 0 && (
            <View style={styles.cartBadge}>
              <Text style={styles.cartBadgeText}>{cart.reduce((sum, i) => sum + i.quantity, 0)}</Text>
            </View>
          )}
        </TouchableOpacity>
      </View>
        <Text style={styles.subtitle}>Stylish & Comfortable Shirts</Text>
<Text style={styles.sectionTitle}>Shop Men's Wear</Text>

      <FlatList
        data={mensProducts}
        renderItem={renderProduct}
        keyExtractor={(item) => item.id.toString()}
        numColumns={NUM_COLUMNS}
        contentContainerStyle={styles.grid}
        showsVerticalScrollIndicator={false}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: "#F7F9FC" },
  header: { backgroundColor: "#000", padding: 16, flexDirection: "row", justifyContent: "space-between", alignItems: "center" },
  title: { fontSize: 22, fontWeight: "bold", color: "#fff",  },
   subtitle: {
    textAlign: "center",
    fontSize: 14,
    color: "#555",
    marginTop: 4,
    marginBottom: 12,
  },
    sectionTitle: { fontSize: 20, fontWeight: "600", marginBottom: 15 },
  cartContainer: { position: "relative", padding: 5 },
  cartIcon: { fontSize: 28, color: "#fff" },
  cartBadge: { position: "absolute", top: -4, right: -4, backgroundColor: "red", borderRadius: 8, width: 18, height: 18, justifyContent: "center", alignItems: "center" },
  cartBadgeText: { color: "#fff", fontSize: 10, fontWeight: "bold" },

  grid: { paddingHorizontal: 8, paddingBottom: 20, justifyContent: "space-between" },
  card: { flex: 1, backgroundColor: "#fff", borderRadius: 12, overflow: "hidden", margin: CARD_MARGIN, shadowColor: "#000", shadowOpacity: 0.1, shadowRadius: 6, elevation: 3 },
  productImage: { width: "100%", height: 200, resizeMode: "cover" },
  cardContent: { padding: 12 },
  productName: { fontSize: 16, fontWeight: "bold", marginBottom: 4 },
  productPrice: { fontSize: 14, color: "#555", marginBottom: 10 },
  optionLabel: { fontSize: 14, fontWeight: "600", marginTop: 10 },
  optionsContainer: { flexDirection: "row", flexWrap: "wrap", marginVertical: 6 },
  optionButton: { borderWidth: 1, borderColor: "#ccc", paddingHorizontal: 8, paddingVertical: 4, borderRadius: 6, marginRight: 6, marginBottom: 6 },
  optionButtonSelected: { backgroundColor: "#000", borderColor: "#000" },
  optionText: { fontSize: 12 },
  optionTextSelected: { color: "#fff" },
  button: { backgroundColor: "#000", paddingVertical: 10, borderRadius: 8, alignItems: "center", marginTop: 10 },
  buttonText: { color: "#fff", fontWeight: "bold" },
});
