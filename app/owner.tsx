import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  FlatList,
  StyleSheet,
  TextInput,
  TouchableOpacity,
  Image,
  Alert,
  SafeAreaView,
} from "react-native";
import { db } from "@/firebase";
import {
  collection,
  getDocs,
  orderBy,
  query,
  updateDoc,
  doc,
  serverTimestamp,
} from "firebase/firestore";
import { KeyboardAwareScrollView } from "react-native-keyboard-aware-scroll-view";
import { router } from "expo-router";

interface Order {
  id: string;
  cart: any[];
  total: number;
  customer: {
    name: string;
    address: string;
    contact: string;
  };
  createdAt: any;
  completed?: boolean;
  completedAt?: any;
}

const OWNER_PASSWORD = "admin123";

export default function OwnerPage() {
  const [orders, setOrders] = useState<Order[]>([]);
  const [authenticated, setAuthenticated] = useState(false);
  const [passwordInput, setPasswordInput] = useState("");
  const [filter, setFilter] = useState<
    "all" | "completed" | "pending" | "analytics"
  >("all");

  const authenticate = () => {
    if (passwordInput === OWNER_PASSWORD) {
      setAuthenticated(true);
      fetchOrders();
      setPasswordInput("");
    } else {
      Alert.alert("Access Denied", "Incorrect password.");
    }
  };

  const logout = () => {
    setAuthenticated(false);
    setOrders([]);
  };

  const fetchOrders = async () => {
    try {
      const q = query(collection(db, "orders"), orderBy("createdAt", "desc"));
      const querySnapshot = await getDocs(q);
      const fetchedOrders = querySnapshot.docs.map((doc) => ({
        id: doc.id,
        ...doc.data(),
      })) as Order[];
      setOrders(fetchedOrders);
    } catch (error) {
      console.error("Failed to fetch orders", error);
    }
  };

  const markCompleted = async (orderId: string) => {
    try {
      const completedTime = serverTimestamp();
      await updateDoc(doc(db, "orders", orderId), {
        completed: true,
        completedAt: completedTime,
      });
      setOrders((prev) =>
        prev.map((order) =>
          order.id === orderId
            ? { ...order, completed: true, completedAt: new Date() }
            : order
        )
      );
    } catch (error) {
      console.error("Failed to mark order as completed", error);
      Alert.alert("Error", "Could not mark the order as completed.");
    }
  };

  const filteredOrders = orders.filter((order) => {
    if (filter === "completed") return order.completed;
    if (filter === "pending") return !order.completed;
    return true;
  });

  const renderOrder = ({ item }: { item: Order }) => {
    const placedDate = item.createdAt?.toDate
      ? item.createdAt.toDate().toLocaleString()
      : "N/A";
    const completedDate = item.completedAt
      ? item.completedAt instanceof Date
        ? item.completedAt.toLocaleString()
        : item.completedAt.toDate?.().toLocaleString() || "N/A"
      : null;

    return (
      <View
        style={[
          styles.orderCard,
          item.completed ? styles.completedCard : styles.pendingCard,
        ]}
      >
        <View style={styles.headerRow}>
          <Text style={styles.orderTitle}>Order ID: {item.id}</Text>
          {!item.completed && <Text style={styles.warning}> ⚠ Pending</Text>}
        </View>

        <Text style={styles.timestamp}>Placed: {placedDate}</Text>
        {item.completed && (
          <Text style={styles.completedDate}>Completed: {completedDate}</Text>
        )}

        <Text style={styles.customerInfo}>
          Name: {item.customer?.name}{"\n"}
          Address: {item.customer?.address}{"\n"}
          Contact: {item.customer?.contact}
        </Text>

        <Text style={styles.itemsHeader}>Items:</Text>
        {item.cart.map((product, index) => (
          <Text key={index} style={styles.itemText}>
            {product.name} - {product.selectedSize || "N/A"}/
            {product.selectedColor || "N/A"} x {product.quantity} ($
            {product.price})
          </Text>
        ))}

        <Text style={styles.orderTotal}>Total: ${item.total}</Text>

        {!item.completed && (
          <TouchableOpacity
            style={styles.completeBtn}
            onPress={() => markCompleted(item.id)}
          >
            <Text style={styles.completeText}>Mark as Completed</Text>
          </TouchableOpacity>
        )}
      </View>
    );
  };

  // --- Analytics View with cards ---
  const renderAnalytics = () => {
    const totalOrders = orders.length;
    const completedOrders = orders.filter((o) => o.completed).length;
    const pendingOrders = orders.filter((o) => !o.completed).length;
    const totalRevenue = orders
      .filter((o) => o.completed)
      .reduce((sum, o) => sum + o.total, 0);

    const data = [
      { title: "Total Orders", value: totalOrders },
      { title: "Completed", value: completedOrders },
      { title: "Pending", value: pendingOrders },
      { title: "Revenue", value: `$${totalRevenue}` },
    ];

    return (
      <View style={styles.analyticsContainer}>
<TouchableOpacity onPress={() => router.push('/owneranalytics')} >
        <Text style={styles.analyticsTitle}>📊 Order Analytics</Text>
</TouchableOpacity>
        <View style={styles.analyticsGrid}>
          {data.map((item, idx) => (
            <View key={idx} style={styles.analyticsCard}>
              <Text style={styles.analyticsCardValue}>{item.value}</Text>
              <Text style={styles.analyticsCardTitle}>{item.title}</Text>
            </View>
          ))}
        </View>
      </View>
    );
  };

  if (!authenticated) {
    return (
      <KeyboardAwareScrollView
        contentContainerStyle={styles.scrollContainer}
        enableOnAndroid
        keyboardShouldPersistTaps="handled"

      >
        <SafeAreaView style={styles.authContainer}>
          <View style={styles.logoContainer}>
            <Image
              source={require("@/assets/image.png")}
              style={styles.logo}
              resizeMode="contain"
            />
          </View>
          <Text style={styles.authTitle}>Admin Login</Text>
          <TextInput
            style={styles.passwordInput}
            placeholder="Enter password"
            placeholderTextColor="#888"
            secureTextEntry
            value={passwordInput}
            onChangeText={setPasswordInput}
          />
          <TouchableOpacity style={styles.loginBtn} onPress={authenticate}>
            <Text style={styles.loginText}>Login</Text>
          </TouchableOpacity>
        </SafeAreaView>
      </KeyboardAwareScrollView>
    );
  }

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.headerContainer}>
        <Text style={styles.header}>All Orders</Text>
        <TouchableOpacity style={styles.logoutBtn} onPress={logout}>
          <Text style={styles.logoutText}>Logout</Text>
        </TouchableOpacity>
      </View>

      {/* Filter buttons */}
      <View style={styles.filterRow}>
        {["all", "completed", "pending", "analytics"].map((f) => (
          <TouchableOpacity
            key={f}
            style={[
              styles.filterBtn,
              filter === f ? styles.activeFilterBtn : null,
            ]}
            onPress={() => setFilter(f as any)}
          >
            <Text
              style={[
                styles.filterText,
                filter === f ? styles.activeFilterText : null,
              ]}
            >
              {f.charAt(0).toUpperCase() + f.slice(1)}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      {filter === "analytics" ? (
        renderAnalytics()
      ) : filteredOrders.length === 0 ? (
        <Text style={styles.empty}>No orders found.</Text>
      ) : (
        <FlatList
          data={filteredOrders}
          keyExtractor={(item) => item.id}
          renderItem={renderOrder}
          contentContainerStyle={{ paddingBottom: 40, paddingTop: 10 }}
          showsVerticalScrollIndicator={false}
        />
      )}
     
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: "#000000ff" },
  scrollContainer: { flexGrow: 1, justifyContent: "center", padding: 20,backgroundColor: "#000000ff" },
  authContainer: { flex: 1, alignItems: "center", justifyContent: "center",backgroundColor: "#000000ff"},
  logoContainer: { marginBottom: 20 },
  logo: { width: 120, height: 120 },
  authTitle: { fontSize: 22, fontWeight: "bold", marginBottom: 20,color: "#ffffffff" },
  passwordInput: {
    width: "100%",
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 8,
    padding: 12,
    marginBottom: 15,
    backgroundColor: "#fff",
  },
  loginBtn: {
    backgroundColor: "#777777ff",
    paddingVertical: 12,
    paddingHorizontal: 30,
    borderRadius: 8,
  },
  loginText: { color: "#fff", fontWeight: "bold", fontSize: 16 },
  headerContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    padding: 15,
    backgroundColor: "#000000ff",
  },
  header: { fontSize: 20, fontWeight: "bold", color: "#fff" },
  logoutBtn: { backgroundColor: "#ff3b30", padding: 8, borderRadius: 5 },
  logoutText: { color: "#fff", fontWeight: "bold" },
  filterRow: {
    flexDirection: "row",
    justifyContent: "space-around",
    padding: 10,
    backgroundColor: "#000000ff",
  },
  filterBtn: {
    paddingVertical: 8,
    paddingHorizontal: 16,
    borderRadius: 20,
    backgroundColor: "#ddd",
  },
  activeFilterBtn: { backgroundColor: "#424242ff" },
  filterText: { fontSize: 14, fontWeight: "600", color: "#000000ff" },
  activeFilterText: { color: "#fff" },
  orderCard: {
    backgroundColor: "#fff",
    margin: 10,
    padding: 15,
    borderRadius: 12,
    elevation: 3,
  },
  completedCard: { borderLeftWidth: 5, borderLeftColor: "#4cd964" },
  pendingCard: { borderLeftWidth: 5, borderLeftColor: "#ff3b30" },
  headerRow: { flexDirection: "row", justifyContent: "space-between" },
  orderTitle: { fontSize: 16, fontWeight: "bold", marginBottom: 5 },
  warning: { color: "#ff3b30", fontWeight: "bold" },
  timestamp: { fontSize: 12, color: "#555" },
  completedDate: { fontSize: 12, color: "#4cd964" },
  customerInfo: { marginVertical: 10, fontSize: 14, color: "#333" },
  itemsHeader: { fontWeight: "bold", marginBottom: 5 },
  itemText: { fontSize: 13, marginLeft: 10 },
  orderTotal: { fontWeight: "bold", marginTop: 10, fontSize: 15 },
  completeBtn: {
    marginTop: 10,
    backgroundColor: "#4cd964",
    paddingVertical: 8,
    borderRadius: 8,
    alignItems: "center",
  },
  completeText: { color: "#fff", fontWeight: "bold" },
  empty: { textAlign: "center", marginTop: 20, fontSize: 16, color: "#666" },

  // --- Analytics styles ---
  analyticsContainer: {
    flex: 1,
    padding: 20,
    alignItems: "center",
  },
  analyticsTitle: {
    fontSize: 22,
    fontWeight: "bold",
    marginBottom: 20,
    color: "#ffffffff"
    ,
  },
  analyticsGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
    width: "100%",
  },
  analyticsCard: {
    width: "48%",
    backgroundColor: "#fff",
    borderRadius: 12,
    padding: 16,
    marginBottom: 16,
    alignItems: "center",
    elevation: 3,
  },
  analyticsCardValue: {
    fontSize: 20,
    fontWeight: "bold",
    color: "#000000ff",
    marginBottom: 6,
  },
   footerBottom: { textAlign: 'center', color: '#888', fontSize: 12, marginTop: 8 },
  analyticsCardTitle: { fontSize: 14, color: "#333", fontWeight: "600" },
});
