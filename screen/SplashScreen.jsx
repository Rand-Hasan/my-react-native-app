import { useNavigation } from "@react-navigation/native";
import { Image, StyleSheet, Text, TouchableOpacity, View } from "react-native";
export default function SplashScreen() {
  const navigation= useNavigation();
  return (
    <View style={styles.container}>

      {/* النصوص */}
      <View style={styles.textContainer}>
        <Text style={styles.smallText}>
          JUICY FRESH DELIVERED_____
        </Text>

        <Text style={styles.title}>
          Taste the 🍓 {"\n"}Difference with a {"\n"}
          <Text style={styles.highlight}>Fresh Fruits</Text>
        </Text>

        <Text style={styles.description}>
          Fresh, juicy fruits delivered to your doorstep healthy{"\n"}
          and your fingertips delicious!
        </Text>
      </View>

      {/* الصورة */}
      <View style={styles.imageContainer}>
        <Image
          source={require("../assets/images/photo.jpg")}
          style={styles.image}
        />
      </View> 
      <TouchableOpacity style={styles.btn}>
        <Text style={styles.textbtn} onPress={()=> navigation.navigate("Home")}>Swap to get started</Text>
      </TouchableOpacity>

    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fbe3e8",
    padding: 20,
  },

  textContainer: {
    flexShrink: 0, 
  },

  smallText: {
    color: "red",
    fontSize: 12,
    marginBottom: 10,
  },

  title: {
    fontWeight: "bold",
    marginBottom: 10,
    fontSize: 30,
  },

  highlight: {
    color: "#ee4b69",
  },

  description: {
    color: "gray",
    fontSize: 15,
    marginBottom: 10,
  },

  imageContainer: {
    width:"100%",
    height:300,
    flex: 1, 
    marginTop: 10,
  },

  image: {
    width: "100%",
    height: "100%",
    resizeMode: "cover",
  },
  btn:{
      height: 75,
    backgroundColor: "#111",
    borderRadius: 40,
    // flexDirection: "row",
    justifyContent: "space-around",
    alignItems: "center",
    marginBottom: 15,
    marginTop: 10,
    paddingHorizontal: 10,
  },
  textbtn:{
    fontSize:20,
    alignItems:"center",
    color:"#fff",
    justifyContent:"space-around",
    paddingHorizontal:70
  }
});
