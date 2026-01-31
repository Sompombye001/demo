import React, { useEffect, useState } from "react";
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, SafeAreaView } from "react-native";
import { collection, getDocs } from "firebase/firestore";
import { db } from "@/firebase";
import { Ionicons } from "@expo/vector-icons";

export default function AnalyticsPage() {
  const [orders, setOrders] = useState<any[]>([]);
  const [dateFilter, setDateFilter] = useState<"all" | "today" | "week" | "month">("all");

  useEffect(() => {
    const fetchOrders = async () => {
      const snapshot = await getDocs(collection(db, "orders"));
      const data = snapshot.docs.map((doc) => ({ id: doc.id, ...doc.data() }));
      setOrders(data);
    };
    fetchOrders();
  }, []);

  // Filter completed orders based on date
  const now = new Date();
  const filteredCompletedOrders = orders.filter((o) => {
    if (!o.completed) return false;
    const completedDate = o.completedAt instanceof Date ? o.completedAt : o.completedAt?.toDate?.();
    if (!completedDate) return false;

    if (dateFilter === "today") return completedDate.toDateString() === now.toDateString();
    if (dateFilter === "week") {
      const weekStart = new Date();
      weekStart.setDate(now.getDate() - now.getDay());
      return completedDate >= weekStart;
    }
    if (dateFilter === "month") return completedDate.getMonth() === now.getMonth() && completedDate.getFullYear() === now.getFullYear();
    return true; // all
  });

  // Top products
  const productCount: Record<string, number> = {};
  filteredCompletedOrders.forEach((order) => {
    order.cart.forEach((item) => {
      productCount[item.name] = (productCount[item.name] || 0) + item.quantity;
    });
  });
  const topProducts = Object.entries(productCount)
    .sort(([, a], [, b]) => b - a)
    .slice(0, 5);

  // Analytics cards
  const totalOrders = orders.length;
  const completedOrders = filteredCompletedOrders.length;
  const pendingOrders = orders.filter((o) => !o.completed).length;
  const totalRevenue = filteredCompletedOrders.reduce((sum, o) => sum + o.total, 0);

  const analytics = [
    { label: "Total Orders", value: totalOrders, color: "#007AFF", icon: "cart-outline" },
    { label: "Completed Orders", value: completedOrders, color: "#34C759", icon: "checkmark-circle-outline" },
    { label: "Pending Orders", value: pendingOrders, color: "#FF9500", icon: "time-outline" },
    { label: "Revenue", value: `$${totalRevenue.toFixed(2)}`, color: "#5856D6", icon: "cash-outline" },
  ];

  return (
     <SafeAreaView style={styles.safeArea}>
   
      <Text style={styles.header}>Analytics</Text>

      {/* Date Filter */}
      <View style={styles.dateFilterRow}>
        {["all", "today", "week", "month"].map((d) => (
          <TouchableOpacity
            key={d}
            style={[styles.filterBtn, dateFilter === d ? styles.activeFilterBtn : null]}
            onPress={() => setDateFilter(d as any)}
          >
            <Text style={[styles.filterText, dateFilter === d ? styles.activeFilterText : null]}>
              {d.charAt(0).toUpperCase() + d.slice(1)}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      {/* Analytics Cards */}
      <View style={styles.cardsContainer}>
        {analytics.map((item, index) => (
          <View key={index} style={[styles.card, { backgroundColor: item.color }]}>
            <Ionicons name={item.icon as any} size={28} color="#fff" style={{ marginBottom: 8 }} />
            <Text style={styles.cardLabel}>{item.label}</Text>
            <Text style={styles.cardValue}>{item.value}</Text>
          </View>
        ))}
      </View>

      {/* Top Products */}
      <Text style={styles.topProductsHeader}>🏆 Top Products</Text>
      <View style={styles.topProductsContainer}>
        {topProducts.length === 0 ? (
          <Text style={{ color: "#888" }}>No sales yet</Text>
        ) : (
          topProducts.map(([name, qty], index) => (
            <View key={index} style={styles.topProductCard}>
              <Text style={styles.topProductText}>{index + 1}. {name}</Text>
              <Text style={styles.topProductQty}>{qty} sold</Text>
            </View>
          ))
        )}
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: "#000000ff", padding: 20 },
  header: { fontSize: 24, fontWeight: "700", marginBottom: 16, color: "#ffffffff" },
  dateFilterRow: { flexDirection: "row", justifyContent: "space-around", marginBottom: 16 },
  filterBtn: { paddingVertical: 6, paddingHorizontal: 14, borderRadius: 8, backgroundColor: "#E0E0E0" },
  activeFilterBtn: { backgroundColor: "#424242ff" },
  filterText: { color: "#000000ff", fontWeight: "600" },
  activeFilterText: { color: "#ffffffff" },
  cardsContainer: { flexDirection: "row", flexWrap: "wrap", justifyContent: "space-between" },
  card: {
    width: "48%",
    padding: 20,
    borderRadius: 16,
    marginBottom: 16,
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowRadius: 6,
    shadowOffset: { width: 0, height: 3 },
    elevation: 3,
    alignItems: "center",
  },
  cardLabel: { fontSize: 16, fontWeight: "500", color: "#fff", marginBottom: 4, textAlign: "center" },
  cardValue: { fontSize: 20, fontWeight: "700", color: "#fff" },
  topProductsHeader: { fontSize: 20, fontWeight: "700", marginBottom: 12, marginTop: 12, color: "#ffffffff" },
  topProductsContainer: { flexDirection: "column" },
  topProductCard: { flexDirection: "row", justifyContent: "space-between", backgroundColor: "#fff", padding: 12, borderRadius: 12, marginBottom: 8, elevation: 2 },
  topProductText: { fontWeight: "600", fontSize: 14 },
  topProductQty: { fontWeight: "700", fontSize: 14, color: "#000000ff" },
});
