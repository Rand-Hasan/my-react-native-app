import DetailsScreen from "@/screen/Details";
import HomeScreen from "@/screen/HomeScreen";
import SplashScreen from "@/screen/SplashScreen";
import { createNativeStackNavigator } from "@react-navigation/native-stack";

export default function Index() {
  const Stack = createNativeStackNavigator();
  return (
    <Stack.Navigator initialRouteName="SplashScreen"  screenOptions={{
    headerShown: false,
  }}>
      <Stack.Screen name="SplashScreen" component={SplashScreen}/>
      <Stack.Screen name="Home" component={HomeScreen}/>
     <Stack.Screen name="details" component={DetailsScreen} />


    </Stack.Navigator>
     
    
  );
}
