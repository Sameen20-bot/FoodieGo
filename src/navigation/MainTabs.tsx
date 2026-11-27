import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import Menu from "../screens/Menu";
import MyOrders from "../screens/MyOrders";
import Admin from "../screens/Admin";
import ContactUs from "../screens/ContactUs";
import { COLORS } from "../constants/colors";
import { Ionicons } from "@expo/vector-icons";

const Tab = createBottomTabNavigator();

export default function MyTabs() {
  return (
    <Tab.Navigator
      screenOptions={{
        tabBarActiveTintColor: COLORS.primary,
        tabBarInactiveTintColor: COLORS.textMuted,
        tabBarStyle: {
          backgroundColor: COLORS.card,
          borderTopColor: COLORS.border,
        },
      }}
    >
      <Tab.Screen
        name="Menu"
        component={Menu}
        options={{
          title: "Menu",
          tabBarIcon: ({ color, size }) => {
            return <Ionicons name="home" size={size} color={color} />;
          },
        }}
      />
      <Tab.Screen
        name="MyOrders"
        component={MyOrders}
        options={{
          title: "Menu",
          tabBarIcon: ({ color, size }) => {
            return <Ionicons name="home" size={size} color={color} />;
          },
        }}
      />
      <Tab.Screen
        name="Admin"
        component={Admin}
        options={{
          title: "Menu",
          tabBarIcon: ({ color, size }) => {
            return <Ionicons name="home" size={size} color={color} />;
          },
        }}
      />
      <Tab.Screen
        name="ContactUs"
        component={ContactUs}
        options={{
          title: "Menu",
          tabBarIcon: ({ color, size }) => {
            return <Ionicons name="home" size={size} color={color} />;
          },
        }}
      />
    </Tab.Navigator>
  );
}
