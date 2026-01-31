import React, { useState, useEffect } from "react";
import {
  View,
  Text,
  TextInput,
  FlatList,
  Image,
  TouchableOpacity,
  StyleSheet,
  SafeAreaView,
  KeyboardAvoidingView,
  ScrollView,
  Platform,
} from "react-native";

import { useFocusEffect, useRouter } from "expo-router";
import { MaterialIcons } from "@expo/vector-icons";
import AsyncStorage from "@react-native-async-storage/async-storage";

export default function SearchPage() {
  const [searchText, setSearchText] = useState("");
  const [items, setItems] = useState<any[]>([]);
  const [filteredItems, setFilteredItems] = useState<any[]>([]);
  const [cartCount, setCartCount] = useState(0);

  const router = useRouter();

  // Mock items (replace with Firestore fetch if needed)
  useEffect(() => {
    setItems([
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
      { id: 1, name: "Classic White Shirt", price: 35, image: "https://via.placeholder.com/300x400" },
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
    ]);
  }, []);

  // Filter items
  useEffect(() => {
    if (searchText.trim() === "") {
      setFilteredItems([]);
    } else {
      const results = items.filter((item) =>
        item.name.toLowerCase().includes(searchText.toLowerCase())
      );
      setFilteredItems(results);
    }
  }, [searchText, items]);

  // Load cart count on mount
  useEffect(() => {
    const loadCartCount = async () => {
      try {
        const json = await AsyncStorage.getItem("cart");
        const items = json ? JSON.parse(json) : [];
        const count = items.reduce((sum: number, item: any) => sum + item.quantity, 0);
        setCartCount(count);
      } catch (err) {
        console.error(err);
      }
    };
    loadCartCount();
  }, []);

  // Refresh cart count when screen is focused
  useFocusEffect(
    React.useCallback(() => {
      const loadCartCount = async () => {
        try {
          const json = await AsyncStorage.getItem("cart");
          const items = json ? JSON.parse(json) : [];
          const count = items.reduce((sum: number, item: any) => sum + item.quantity, 0);
          setCartCount(count);
        } catch (err) {
          console.error(err);
        }
      };
      loadCartCount();
    }, [])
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
          {/* Navbar */}
          <View style={styles.navbar}>
            <Text style={styles.logo}>Clothify</Text>
            <View style={styles.navIcons}>
              <TouchableOpacity onPress={() => router.push("/cart")} style={styles.cartContainer}>
                <MaterialIcons name="local-mall" size={40} color="#ffffffff" />
                {cartCount > 0 && (
                  <View style={styles.cartBadge}>
                    <Text style={styles.cartBadgeText}>{cartCount}</Text>
                  </View>
                )}
              </TouchableOpacity>
            </View>
          </View>

          {/* Search Bar */}
          <View style={styles.bar}>
            
            <TextInput
              style={styles.searchBar}
              placeholder="Search for products..."
              placeholderTextColor={"#ffffffff"}
              value={searchText}
              onChangeText={setSearchText}
              
            />
          </View>

          {/* Results */}
          {searchText.trim() === "" ? (
            <Text style={styles.placeholder}></Text>
          ) : filteredItems.length === 0 ? (
            <Text style={styles.placeholder}>No items found</Text>
          ) : (
            <FlatList
              data={filteredItems}
              keyExtractor={(item) => item.id.toString()}
              renderItem={({ item }) => (
                <TouchableOpacity
                  style={styles.itemCard}
                  onPress={() =>
                    router.push({
                      pathname: "/ShopNow/[id]",
                      params: { id: String(item.id) },
                    })
                  }
                >
                  <Image source={{ uri: item.image }} style={styles.itemImage} />
                  <View style={{ flex: 1 }}>
                    <Text style={styles.itemName}>{item.name}</Text>
                    <Text style={styles.itemPrice}>${item.price}</Text>
                  </View>
                </TouchableOpacity>
              )}
            />
          )}
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#000000ff",
    padding: 16,
  },
  searchBar: {
    backgroundColor: "#777777ff",
    padding: 12,
    borderRadius: 10,
    fontSize: 16,
    marginBottom: 16,
    marginTop: 15,
    width: "90%",
    marginLeft: 20,
  },
  bar: {
    backgroundColor: "#111",
    padding: 16,
    marginTop: 20,
    alignContent: "center",
    alignItems: "center",
  },
  placeholder: {
    fontSize: 16,
    color: "gray",
    textAlign: "center",
    marginTop: 20,
  },
  itemCard: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#fafafa",
    padding: 12,
    marginBottom: 10,
    borderRadius: 12,
    elevation: 1,
  },
  itemImage: {
    width: 60,
    height: 60,
    borderRadius: 8,
    marginRight: 12,
  },
  itemName: {
    fontSize: 16,
    fontWeight: "600",
  },
  itemPrice: {
    fontSize: 14,
    color: "gray",
    marginTop: 4,
  },
  navbar: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    padding: 16,
    backgroundColor: "#000000ff",
    borderBottomWidth: 1,
    borderBottomColor: "#ddd",
  },
  logo: { fontSize: 24, fontWeight: "bold", color: "#ffffffff" },
  navIcons: { flexDirection: "row", alignItems: "center", gap: 12 },
  cartContainer: { marginLeft: 12, justifyContent: "center", alignItems: "center" },
  cartBadge: {
    position: "absolute",
    right: -4,
    top: -4,
    backgroundColor: "red",
    borderRadius: 8,
    width: 16,
    height: 16,
    justifyContent: "center",
    alignItems: "center",
  },
  cartBadgeText: { color: "#fff", fontSize: 10, fontWeight: "bold" },
});
