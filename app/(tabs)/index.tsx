import { router } from 'expo-router';
import React, { useState, useEffect } from 'react';
import { View, Text, Image, TouchableOpacity, ScrollView, StyleSheet, Dimensions } from 'react-native';
import { KeyboardAwareScrollView } from 'react-native-keyboard-aware-scroll-view';
import { SafeAreaView } from 'react-native-safe-area-context';
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useFocusEffect } from '@react-navigation/native';

const { width } = Dimensions.get('window');

export default function HomePage() {
  const [cartCount, setCartCount] = useState(0);

  // Load cart count on mount
  useEffect(() => {
    const loadCartCount = async () => {
      try {
        const json = await AsyncStorage.getItem('cart');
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
          const json = await AsyncStorage.getItem('cart');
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
    <KeyboardAwareScrollView contentContainerStyle={{ flexGrow: 1 }} keyboardShouldPersistTaps="handled">
      <SafeAreaView style={styles.safeArea}>

        {/* Navbar */}
        <View style={styles.navbar}>
  <TouchableOpacity onPress={() => router.push('/')}>
          <Text style={styles.logo}>Clothify</Text>
</TouchableOpacity>
          <View style={styles.navIcons}>
            {/* Cart inside header */}
            <TouchableOpacity onPress={() => router.push('/cart')} style={styles.cartContainer}>
              <MaterialIcons name="local-mall" size={40} color="#ffffffff" />
              {cartCount > 0 && (
                <View style={styles.cartBadge}>
                  <Text style={styles.cartBadgeText}>{cartCount}</Text>
                </View>
              )}
            </TouchableOpacity>
          </View>
        </View>

        {/* Hero Section */}
        <View style={styles.heroSection}>
          <Image
            source={{ uri: 'https://images.unsplash.com/photo-1503342217505-b0a15ec3261c' }}
            style={styles.heroImage}
          />
          <View style={styles.heroOverlay}>
            <Text style={styles.heroTitle}>Summer Collection 2025</Text>
            <TouchableOpacity style={styles.heroButton} onPress={() => router.push('/ShopNow')}>
              <Text style={styles.heroButtonText}>Shop Now</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* Categories Row 1 */}
        <View style={styles.btnsRow}>
          <TouchableOpacity style={styles.categoryButton} onPress={() => router.push('/menshop')}>
            <Text style={styles.categoryButtonText}>Men</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.categoryButton} onPress={() => router.push('/womenshop')}>
            <Text style={styles.categoryButtonText}>Women</Text>
          </TouchableOpacity>
        </View>

        {/* Categories Row 2 */}
        <View style={styles.btnsRow}>
          <TouchableOpacity style={styles.categoryButton3} onPress={() => router.push('/tracksuits')}>
            <Text style={styles.categoryButtonText}>Track-Suits</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.categoryButton3} onPress={() => router.push('/shirts')}>
            <Text style={styles.categoryButtonText}>Shirts</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.categoryButton3} onPress={() => router.push('/pants')}>
            <Text style={styles.categoryButtonText}>Pants</Text>
          </TouchableOpacity>
        </View>

        

        {/* Footer */}
        <View style={styles.footer}>
          <View style={styles.footerTop}>
            <View>
              <Text style={styles.footerTitle}>Clothify</Text>
              <Text style={styles.footerText}>Shop Smarter.</Text>
              <Text style={styles.footerText}>Live Smarter.</Text>
            </View>
            <View>
              <Text style={styles.footerTitle}>Links</Text>
              <TouchableOpacity onPress={() => router.push('/aboutus')} >
                <Text style={styles.footerLink}>About Us</Text>
              </TouchableOpacity>
              <TouchableOpacity onPress={() => router.push('/contactus')} >
                <Text style={styles.footerLink}>Contact Us</Text>
              </TouchableOpacity>
            </View>
            <View>
              <Text style={styles.footerTitle}>Follow Us</Text>
              <View style={styles.socialLinks}>
                <TouchableOpacity onPress={() => router.push('/owner')} >
                  <Text style={styles.footerLink}>Instagram</Text>
                </TouchableOpacity>
              </View>
            </View>
          </View>
           <TouchableOpacity onPress={() => router.push('/owner')} >
                  <Text style={styles.footerBottom}>Admin </Text>
                </TouchableOpacity>
          <Text style={styles.footerBottom}>&copy; 2025 Clothify. All rights reserved.</Text>
        </View>
      </SafeAreaView>
    </KeyboardAwareScrollView>
  );
}

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: '#000000ff' },
  navbar: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', padding: 16, backgroundColor: '#000000ff', borderBottomWidth: 1, borderBottomColor: '#ddd' },
  logo: { fontSize: 24, fontWeight: 'bold', color: '#ffffffff' },
  navIcons: { flexDirection: 'row', alignItems: 'center', gap: 12 },

  cartContainer: { marginLeft: 12, justifyContent: 'center', alignItems: 'center' },
  cartBadge: {
    position: 'absolute',
    right: -4,
    top: -4,
    backgroundColor: 'red',
    borderRadius: 8,
    width: 16,
    height: 16,
    justifyContent: 'center',
    alignItems: 'center',
  },
  cartBadgeText: { color: '#fff', fontSize: 10, fontWeight: 'bold' },

  heroSection: { position: 'relative', height: width * 1.7, marginBottom: 20,backgroundColor: '#000000ff' },
  heroImage: { width: '100%', height: '100%', borderRadius: 12 },
  heroOverlay: { position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, justifyContent: 'center', alignItems: 'center', backgroundColor: 'rgba(0,0,0,0.4)', borderRadius: 12, paddingHorizontal: 16 },
  heroTitle: { fontSize: 32, color: '#fff', fontWeight: 'bold', marginBottom: 16, textAlign: 'center' },
  heroButton: { backgroundColor: '#777777ff', paddingVertical: 12, paddingHorizontal: 24, borderRadius: 8 },
  heroButtonText: { color: '#fff', fontSize: 18, fontWeight: 'bold' },

  btnsRow: { flexDirection: 'row', justifyContent: 'space-between', marginVertical: 12, paddingHorizontal: 16 },
  categoryButton: { flex: 1, backgroundColor: '#757575', paddingVertical: 24, marginHorizontal: 8, borderRadius: 8, justifyContent: 'center', alignItems: 'center' },
  categoryButton3: { flex: 1, backgroundColor: '#757575', paddingVertical: 24, marginHorizontal: 5, borderRadius: 8, justifyContent: 'center', alignItems: 'center' },
  categoryButtonText: { color: '#fff', fontSize: 22, fontWeight: 'bold', textAlign: 'center' },

  footer: { backgroundColor: '#111', padding: 16, marginTop: 20, },
  footerTop: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 12 },
  footerTitle: { fontWeight: 'bold', fontSize: 16, color: '#fff', marginBottom: 4 },
  footerText: { color: '#777777ff', fontSize: 14 },
  footerLink: { color: '#777777ff', fontSize: 14, marginBottom: 2 },
  socialLinks: { flexDirection: 'row', gap: 12 },
  footerBottom: { textAlign: 'center', color: '#888', fontSize: 12, marginTop: 8 },
});
