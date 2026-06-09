import CardScreen from "@/component/card";
import { Ionicons } from "@expo/vector-icons";
import React from "react";
import { ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View } from "react-native";

export default function HomeScreen() {
  const fruits = [
  {
    name: "Honey Melon",
    price: "$105",
    weight: "1000 GMS",
    image: require("../assets/images/photo.jpg"),
  },

  {
    name: "Strawberry",
    price: "$95",
    weight: "800 GMS",
    image: require("../assets/images/photo2.jpg"),
  },

  {
    name: "Apple",
    price: "$70",
    weight: "500 GMS",
    image: require("../assets/images/photo3.jpg"),
  },
];
  return (
   <View style={styles.container}>
    {/* /* HEADER */ }
    <View style={styles.header}>
      <TouchableOpacity style={styles.menubtn}>
        <Ionicons name="menu" size={22} color={"#fff"}/>
      </TouchableOpacity>
      <View style={styles.iconheader}>
       <TouchableOpacity style={styles.iconbtn}>
        <Ionicons name="mail-outline" size={20} color={"#000"} />
      </TouchableOpacity>
       <TouchableOpacity style={styles.iconbtn }>
        <Ionicons name="bag-outline" size={20} color={"#000"} />
      </TouchableOpacity>
      </View>
    </View>
    {/* search bar */}
     <View style={styles.searchBar}>
       <Ionicons name="search-outline" size={20} color="gray" />
        <TextInput placeholder="Search Fruits"  placeholderTextColor="gray"style={styles.input}/>
     </View>
     {/* CATEGORIES */}
     <View >
      <ScrollView horizontal showsHorizontalScrollIndicator={false}
        style={styles.categoriesContainer } >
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
     </View>

     <ScrollView showsVerticalScrollIndicator={false}contentContainerStyle={styles.scrollContainer}>
       {/* عمل الخريطة (Mapping) لتوليد الكروت ديناميكياً */}
          {fruits.map((item, index) => (
            <CardScreen
              key={index} // معرف فريد لكل عنصر لتفادي تحذيرات React
              name={item.name}
              price={item.price}
              weight={item.weight}
              image={item.image}
            />
          ))}
     </ScrollView>
      <View style={styles.navBar}>

  <TouchableOpacity style={styles.activeItem}>
    <Ionicons name="home-outline" size={20} color="#fff" />
    <Text style={styles.activeText}>Today</Text>
  </TouchableOpacity>

  <TouchableOpacity style={styles.item}>
    <Ionicons name="wallet-outline" size={20} color="#fff" />
  </TouchableOpacity>

  <TouchableOpacity style={styles.item}>
    <Ionicons name="bag-outline" size={20} color="#fff" />
  </TouchableOpacity>

  <TouchableOpacity style={styles.item}>
    <Ionicons name="heart-outline" size={20} color="#fff" />
  </TouchableOpacity>

</View>
   </View>
  );
}
 const styles= StyleSheet.create({
        container:{
          flex:1,
           backgroundColor: "#ffeef2",
           paddingTop: 50,
            paddingHorizontal: 20,
        },
        header:{
         flexDirection: "row",
         justifyContent: "space-between",
         alignItems: "center",
        },
        iconheader:{
          flexDirection: "row",
          gap:10
        },

        menubtn:{
         width: 50,
         height: 50,
        borderRadius: 25, 
        backgroundColor: "#111",
        justifyContent: "center",
        alignItems: "center",         
        },
        iconbtn:{
           width: 45,
           height: 45,
            borderRadius: 22,
           backgroundColor: "#fff",
          justifyContent: "center",
         alignItems: "center",
        },
        searchBar:{
          flexDirection:"row",
          marginTop:20,
          backgroundColor:"#fff",
          borderRadius:20,
          height:55,
          paddingHorizontal:15,
          alignItems:"center"
        },
        input:{
          flex:1,
          marginLeft:10,
          height:20
        },
        categoriesContainer:{
           marginTop: 20,
           maxHeight: 50,
          
        },
        activeCategory:{
          backgroundColor:"#ff4d73",
          paddingHorizontal: 22,
        borderRadius: 35,
        justifyContent: "center",
         marginRight: 10,
         height:40
        }, 
        activeCategoryText:{
          color:"#fff"
        },
        category:{
           backgroundColor:"#fff",
          paddingHorizontal: 22,
        borderRadius: 35,
        justifyContent: "center",
         marginRight: 10,
         height:40,
        
        },
        categoryText:{
          color: "#666"
        },
        scrollContainer: {
    paddingVertical: 20,     
    alignItems: "center",    
  }, 
  navBar: {
  flexDirection: "row",
  backgroundColor: "#111",
  borderRadius: 40,
  padding: 6,
  alignItems: "center",
   marginBottom: 30,
},

activeItem: {
  flexDirection: "row",
  alignItems: "center",
  backgroundColor: "#ff4d73",
  borderRadius: 30,
  paddingHorizontal: 18,
  height: 50,
},

activeText: {
  color: "#fff",
  marginLeft: 6,
},

item: {
  width: 50,
  height: 50,
  borderRadius: 25,
  justifyContent: "center",
  alignItems: "center",
  marginLeft: 8,
},
     
 })
