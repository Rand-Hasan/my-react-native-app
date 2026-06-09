import React from "react";
import { View,Text,StyleSheet,TouchableOpacity,TextInput,Image,ScrollView,} from "react-native";

import { Ionicons } from "@expo/vector-icons";

export default function Test() {
  return (
    <View style={styles.container}>

      {/* HEADER */}
      <View style={styles.header}>
        <TouchableOpacity style={styles.menuBtn}>
          <Ionicons name="menu" size={22} color="#fff" />
        </TouchableOpacity>

        <View style={styles.headerIcons}>
          <TouchableOpacity style={styles.iconBtn}>
            <Ionicons
              name="mail-outline"
              size={20}
              color="#000"
            />
          </TouchableOpacity>

          <TouchableOpacity style={styles.iconBtn}>
            <Ionicons
              name="bag-outline"
              size={20}
              color="#000"
            />
          </TouchableOpacity>
        </View>
      </View>

      {/* SEARCH BAR */}
      <View style={styles.searchBar}>
        <Ionicons
          name="search-outline"
          size={20}
          color="gray"
        />

        <TextInput
          placeholder="Search Fruits"
          placeholderTextColor="gray"
          style={styles.input}
        />
      </View>

      {/* CATEGORIES */}
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        style={styles.categoriesContainer}
      >
        <TouchableOpacity style={styles.activeCategory}>
          <Text style={styles.activeCategoryText}>All</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.category}>
          <Text style={styles.categoryText}>Apple</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.category}>
          <Text style={styles.categoryText}>Strawberry</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.category}>
          <Text style={styles.categoryText}>Daily Fruits</Text>
        </TouchableOpacity>
      </ScrollView>

      {/* PRODUCTS */}
      <ScrollView showsVerticalScrollIndicator={false}>

        {/* CARD 1 */}
        <View style={styles.card}>

          <View style={styles.cardTop}>
            <Ionicons
              name="bag-outline"
              size={20}
              color="#000"
            />

            <Ionicons
              name="heart"
              size={20}
              color="red"
            />
          </View>

          <Image
            source={require("../assets/images/photo.jpg")}
            style={styles.productImage}
          />

          <Text style={styles.price}>$ 105.00</Text>

          <Text style={styles.productName}>
            Honey Melon
          </Text>

          <Text style={styles.weight}>
            1000 GMS
          </Text>

          <TouchableOpacity style={styles.arrowBtn}>
            <Ionicons
              name="arrow-forward"
              size={20}
              color="#fff"
            />
          </TouchableOpacity>
        </View>

        {/* CARD 2 */}
        <View style={styles.card}>

          <View style={styles.cardTop}>
            <Ionicons
              name="bag-outline"
              size={20}
              color="#000"
            />

            <Ionicons
              name="heart-outline"
              size={20}
              color="#000"
            />
          </View>

          <Image
           source={require("../assets/images/photo.jpg")}
            style={styles.productImage}
          />

          <Text style={styles.price}>$ 95.00</Text>

          <Text style={styles.productName}>
            Strawberry
          </Text>

          <Text style={styles.weight}>
            800 GMS
          </Text>

          <TouchableOpacity style={styles.arrowBtn}>
            <Ionicons
              name="arrow-forward"
              size={20}
              color="#fff"
            />
          </TouchableOpacity>
        </View>

      </ScrollView>

      {/* BOTTOM NAV */}
      <View style={styles.bottomNav}>

        <TouchableOpacity style={styles.activeBottomBtn}>
          <Ionicons
            name="home"
            size={22}
            color="#fff"
          />
          <Text style={styles.bottomText}>Today</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.bottomBtn}>
          <Ionicons
            name="chatbox-outline"
            size={22}
            color="#fff"
          />
        </TouchableOpacity>

        <TouchableOpacity style={styles.bottomBtn}>
          <Ionicons
            name="bag-outline"
            size={22}
            color="#fff"
          />
        </TouchableOpacity>

        <TouchableOpacity style={styles.bottomBtn}>
          <Ionicons
            name="heart-outline"
            size={22}
            color="#fff"
          />
        </TouchableOpacity>

      </View>
    </View>
  );
}

const styles = StyleSheet.create({

  container: {
    flex: 1,
    backgroundColor: "#ffeef2",
    paddingTop: 50,
    paddingHorizontal: 20,
  },

//   /* HEADER */

  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },

  menuBtn: {
    width: 50,
    height: 50,
    borderRadius: 25,
    backgroundColor: "#111",
    justifyContent: "center",
    alignItems: "center",
  },

  headerIcons: {
    flexDirection: "row",
    gap: 10,
  },

  iconBtn: {
    width: 45,
    height: 45,
    borderRadius: 22,
    backgroundColor: "#fff",
    justifyContent: "center",
    alignItems: "center",
  },

  /* SEARCH */

  searchBar: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#fff",
    borderRadius: 20,
    paddingHorizontal: 15,
    marginTop: 25,
    height: 55,
  },

  input: {
    marginLeft: 10,
    flex: 1,
  },

  /* CATEGORIES */

  categoriesContainer: {
    marginTop: 20,
    maxHeight: 50,
  },

  activeCategory: {
    backgroundColor: "#ff4d73",
    paddingHorizontal: 22,
    borderRadius: 25,
    justifyContent: "center",
    marginRight: 10,
  },

  activeCategoryText: {
    color: "#fff",
    fontWeight: "bold",
  },

  category: {
    backgroundColor: "#fff",
    paddingHorizontal: 22,
    borderRadius: 25,
    justifyContent: "center",
    marginRight: 10,
  },

  categoryText: {
    color: "#666",
  },

  /* CARD */

  card: {
    backgroundColor: "#fff",
    borderRadius: 30,
    padding: 20,
    marginTop: 20,
    position: "relative",
  },

  cardTop: {
    flexDirection: "row",
    justifyContent: "space-between",
  },

  productImage: {
    width: "100%",
    height: 180,
    resizeMode: "contain",
    marginVertical: 10,
  },

  price: {
    fontSize: 24,
    fontWeight: "bold",
  },

  productName: {
    fontSize: 16,
    color: "#333",
    marginTop: 5,
  },

  weight: {
    color: "gray",
    marginTop: 3,
  },

  arrowBtn: {
    position: "absolute",
    right: 20,
    bottom: 20,
    width: 50,
    height: 50,
    borderRadius: 25,
    backgroundColor: "#ff4d73",
    justifyContent: "center",
    alignItems: "center",
  },

  /* BOTTOM NAV */

  bottomNav: {
    height: 75,
    backgroundColor: "#111",
    borderRadius: 40,
    flexDirection: "row",
    justifyContent: "space-around",
    alignItems: "center",
    marginBottom: 15,
    marginTop: 10,
    paddingHorizontal: 10,
  },

  activeBottomBtn: {
    backgroundColor: "#ff4d73",
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 18,
    paddingVertical: 12,
    borderRadius: 30,
    gap: 8,
  },

  bottomBtn: {
    width: 45,
    height: 45,
    justifyContent: "center",
    alignItems: "center",
  },

  bottomText: {
    color: "#fff",
    fontWeight: "bold",
  },
});