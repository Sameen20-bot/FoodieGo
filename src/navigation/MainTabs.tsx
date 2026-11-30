import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import Menu from "../screens/Menu";
import MyOrders from "../screens/MyOrders";
import Admin from "../screens/Admin";
import ContactUs from "../screens/ContactUs";
import { COLORS } from "../constants/colors";
import { Ionicons } from "@expo/vector-icons";
import { s } from "react-native-size-matters";

const Tab = createBottomTabNavigator();

export default function MyTabs() {
  return (
    <Tab.Navigator
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: COLORS.primary,
        tabBarInactiveTintColor: COLORS.textMuted,
        tabBarShowLabel: false,
        tabBarStyle: {
          position: "absolute",
          bottom: s(18),
          height: s(70),
          borderRadius: s(24),
          marginHorizontal: s(16),
          backgroundColor: COLORS.tabBar,
          borderTopColor: COLORS.border,
          elevation: s(10),
          borderColor: COLORS.border,
          borderWidth: s(2)
        },
      }}
    >
      <Tab.Screen
        name="Menu"
        component={Menu}
        options={{
          title: "Menu",
          tabBarIcon: ({ color, size }) => {
            return <Ionicons name="home-outline" size={size} color={color} />;
          },
        }}
      />
      <Tab.Screen
        name="MyOrders"
        component={MyOrders}
        options={{
          title: "Orders",
          tabBarIcon: ({ color, size }) => {
            return (
              <Ionicons name="receipt-outline" size={size} color={color} />
            );
          },
        }}
      />
      <Tab.Screen
        name="Admin"
        component={Admin}
        options={{
          title: "Admin",
          tabBarIcon: ({ color, size }) => {
            return <Ionicons name="grid-outline" size={size} color={color} />;
          },
        }}
      />
      <Tab.Screen
        name="ContactUs"
        component={ContactUs}
        options={{
          title: "Contact",
          tabBarIcon: ({ color, size }) => {
            return (
              <Ionicons name="chatbubble-outline" size={size} color={color} />
            );
          },
        }}
      />
    </Tab.Navigator>
  );
}
