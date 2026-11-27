import { createNativeStackNavigator } from "@react-navigation/native-stack";
import Intro from "../screens/Intro";
import FoodDetail from "../screens/FoodDetail";
import Payment from "../screens/Payment";
import MainTabs from "./MainTabs";

const Stack = createNativeStackNavigator();

function RootStackNavigator() {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name="Intro" component={Intro} />
      <Stack.Screen name="MainTabs" component={MainTabs} />
      <Stack.Screen name="FoodDetail" component={FoodDetail} />
      <Stack.Screen name="Payment" component={Payment} />
    </Stack.Navigator>
  );
}

export default RootStackNavigator;
