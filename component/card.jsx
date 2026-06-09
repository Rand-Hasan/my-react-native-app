import { Ionicons } from "@expo/vector-icons";
import { useNavigation } from "@react-navigation/native";
import React from "react";
import { ImageBackground, Text, TouchableOpacity, View } from "react-native"; // تم إضافة Text هنا

export default function CardScreen(props) {
    const navigation= useNavigation();
  
  return (
    <View style={{
      width: 300,
      backgroundColor: "#fff",
      borderRadius: 20,
      padding: 15,
      marginRight: 15,
      // أضفت ظلال خفيفة لتعطي الكرت طابع التصميم الأصلي
      shadowColor: "#000",
      shadowOffset: { width: 0, height: 2 },
      shadowOpacity: 0.05,
      shadowRadius: 5,
      elevation: 2, 
      marginTop:15
    }}>

      {/* TOP */}
      <View style={{
        flexDirection: "row",
        justifyContent: "space-between",
      }}>
        <Ionicons name="bag-outline" size={20} color="#000" />
        <Ionicons name="heart-outline" size={20} color="#000" />
      </View>

      {/* IMAGE */}
      <ImageBackground
        source={props.image}
        style={{
          width: 210,
          height: 190,
          alignSelf: "center",
          resizeMode: "contain",
          borderRadius: 20,  }} 
          imageStyle={{
           borderRadius: 10,
}}
      />

      {/* TEXT */}
      <Text style={{ fontSize: 18, fontWeight: "bold", marginTop: 10 }}>{props.price}</Text>
      <Text style={{ fontSize: 14, color: "#333", fontWeight: "600" }}>{props.name}<Text style={{ fontSize: 12, color: "#888", marginBottom: 10 }}> {props.weight}</Text></Text>

      {/* BUTTON */}
      <TouchableOpacity style={{
        backgroundColor: "#ff4d73",
        width: 40,
        height: 40,
        borderRadius: 20,
        justifyContent: "center",
        alignItems: "center",
        alignSelf: "flex-end",
      }} onPress={() =>
  navigation.navigate("details", {
    product: {
      name: props.name,
      price: props.price,
      weight: props.weight,
      image: props.image,
    },
  })

}>
        <Ionicons name="arrow-forward" size={20} color="#fff" />
      </TouchableOpacity>

    </View>
  );
}