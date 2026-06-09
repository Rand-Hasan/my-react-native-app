import { Ionicons } from "@expo/vector-icons";
import { useNavigation } from "@react-navigation/native";
import { Image, StyleSheet, Text, TouchableOpacity, View } from "react-native";

export default function DetailsScreen({ route }: any) {
  const navigation = useNavigation();

  const { product } = route.params;

  return (
    <View style={styles.container}>

      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity style={styles.iconBtn}   onPress={() => navigation.goBack()}>
          <Ionicons name="chevron-back" size={22} color="#000" />
        </TouchableOpacity>

        <TouchableOpacity style={styles.iconBtn}>
          <Ionicons name="heart-outline" size={22} color="#000" />
        </TouchableOpacity>
      </View>

      {/* Product Image */}
      <Image
        source={product.image}
        style={styles.productImage}
      />

      {/* White Card */}
      <View style={styles.infoCard}>

        <View style={styles.titleRow}>
          <View>
            <Text style={styles.title}>
              {product.name}
            </Text>

            <Text style={styles.subTitle}>
              Best Quality {product.name}
            </Text>
          </View>

          <View style={styles.ratingContainer}>
            <Ionicons
              name="star"
              size={16}
              color="#FFD700"
            />
            <Text style={styles.rating}>
              4.5
            </Text>
          </View>
        </View>

        {/* Quantity + Price */}
        <View style={styles.priceRow}>

          <View style={styles.counterContainer}>

            <TouchableOpacity style={styles.counterBtn}>
              <Text style={styles.counterText}>-</Text>
            </TouchableOpacity>

            <Text style={styles.quantity}>
              1
            </Text>

            <TouchableOpacity style={styles.plusBtn}>
              <Text style={styles.plusText}>+</Text>
            </TouchableOpacity>

          </View>

          <Text style={styles.price}>
            {product.price}
          </Text>

        </View>

        {/* Tabs */}
        <View style={styles.tabsRow}>

          <Text style={styles.activeTab}>
            Details
          </Text>

          <Text style={styles.tab}>
            Reviews
          </Text>

        </View>

        {/* Description */}
        <Text style={styles.description}>
          Farm-fresh, juicy strawberries bursting with sweetness
          rich in Vitamin C. Perfect for healthy snacks,
          desserts, or refreshing smoothies.
        </Text>

        {/* Add To Cart */}
        <TouchableOpacity style={styles.cartBtn}>

          <View style={styles.cartIcon}>
            <Ionicons
              name="cart-outline"
              size={18}
              color="#fff"
            />
          </View>

          <Text style={styles.cartText}>
            Add to cart
          </Text>

          <Ionicons
            name="chevron-forward"
            size={18}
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

  header: {
    flexDirection: "row",
    justifyContent: "space-between",
  },

  iconBtn: {
    width: 45,
    height: 45,
    borderRadius: 22,
    backgroundColor: "#fff",
    justifyContent: "center",
    alignItems: "center",
  },

  productImage: {
    width: 320,
    height: 280,
    alignSelf: "center",
    resizeMode: "contain",
    marginTop: -20,
  },

  infoCard: {
    backgroundColor: "#fff",
    borderRadius: 35,
    padding: 20,
    marginTop: -30,
    flex: 1,
  },

  titleRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },

  title: {
    fontSize: 28,
    fontWeight: "bold",
  },

  subTitle: {
    color: "#999",
    marginTop: 4,
  },

  ratingContainer: {
    flexDirection: "row",
    alignItems: "center",
  },

  rating: {
    marginLeft: 4,
  },

  priceRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginTop: 25,
  },

  counterContainer: {
    flexDirection: "row",
    alignItems: "center",
  },

  counterBtn: {
    width: 35,
    height: 35,
    borderRadius: 18,
    backgroundColor: "#f0f0f0",
    justifyContent: "center",
    alignItems: "center",
  },

  plusBtn: {
    width: 35,
    height: 35,
    borderRadius: 18,
    backgroundColor: "#ff4d73",
    justifyContent: "center",
    alignItems: "center",
  },

  counterText: {
    fontSize: 20,
  },

  plusText: {
    color: "#fff",
    fontSize: 20,
  },

  quantity: {
    marginHorizontal: 15,
    fontWeight: "bold",
  },

  price: {
    fontSize: 28,
    fontWeight: "bold",
  },

  tabsRow: {
    flexDirection: "row",
    marginTop: 30,
  },

  activeTab: {
    fontWeight: "bold",
    textDecorationLine: "underline",
  },

  tab: {
    marginLeft: 20,
    color: "#777",
  },

  description: {
    marginTop: 20,
    color: "#666",
    lineHeight: 22,
  },

  cartBtn: {
    backgroundColor: "#111",
    borderRadius: 30,
    height: 60,
    marginTop: 60,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 15,
  },

  cartIcon: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: "#ff4d73",
    justifyContent: "center",
    alignItems: "center",
  },

  cartText: {
    color: "#fff",
    fontWeight: "bold",
    fontSize: 16,
  },
});