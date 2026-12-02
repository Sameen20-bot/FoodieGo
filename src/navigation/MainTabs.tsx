import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import Menu from "../screens/Menu";
import MyOrders from "../screens/MyOrders";
import Admin from "../screens/Admin";
import ContactUs from "../screens/ContactUs";
import { COLORS } from "../constants/colors";
import { Ionicons } from "@expo/vector-icons";
import { s } from "react-native-size-matters";
import { StyleSheet, Text, View } from "react-native";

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
          height: s(60),
          borderRadius: s(24),
          marginHorizontal: s(10),
          backgroundColor: COLORS.tabBar,
          borderTopColor: COLORS.border,
          elevation: s(10),
          borderColor: COLORS.border,
          borderWidth: s(2),
          paddingTop: s(0),
          paddingBottom: s(0),
          paddingHorizontal: s(12),
        },
        tabBarIconStyle: {
          width: "100%",
          height: s(46),
        },
        tabBarItemStyle: {
          justifyContent: "center",
          alignItems: "center",
        },
      }}
    >
      <Tab.Screen
        name="Menu"
        component={Menu}
        options={{
          title: "Menu",
          tabBarIcon: ({ color, size, focused }) => {
            return (
              <View style={[styles.iconBox, focused && styles.activeBox]}>
                <Ionicons
                  name="home-outline"
                  size={size}
                  color={focused ? COLORS.onPrimary : color}
                />
                {focused && (
                  <Text style={[focused && styles.activeText]}>Menu</Text>
                )}
              </View>
            );
          },
        }}
      />
      <Tab.Screen
        name="MyOrders"
        component={MyOrders}
        options={{
          title: "Orders",
          tabBarIcon: ({ color, size, focused }) => {
            return (
              <View style={[styles.iconBox, focused && styles.activeBox]}>
                <Ionicons
                  name="receipt-outline"
                  size={size}
                  color={focused ? COLORS.onPrimary : color}
                />
                {focused && (
                  <Text style={[focused && styles.activeText]}>Orders</Text>
                )}
              </View>
            );
          },
        }}
      />
      <Tab.Screen
        name="Admin"
        component={Admin}
        options={{
          title: "Admin",
          tabBarIcon: ({ color, size, focused }) => {
            return (
              <View style={[styles.iconBox, focused && styles.activeBox]}>
                <Ionicons
                  name="grid-outline"
                  size={size}
                  color={focused ? COLORS.onPrimary : color}
                />
                {focused && (
                  <Text style={[focused && styles.activeText]}>Admin</Text>
                )}
              </View>
            );
          },
        }}
      />
      <Tab.Screen
        name="ContactUs"
        component={ContactUs}
        options={{
          title: "Contact",
          tabBarIcon: ({ color, size, focused }) => {
            return (
              <View style={[styles.iconBox, focused && styles.activeBox]}>
                <Ionicons
                  name="chatbubble-outline"
                  size={size}
                  color={focused ? COLORS.onPrimary : color}
                />
                {focused && (
                  <Text style={[focused && styles.activeText]}>Contact</Text>
                )}
              </View>
            );
          },
        }}
      />
    </Tab.Navigator>
  );
}

const styles = StyleSheet.create({
  iconBox: {
    width: s(46),
    height: s(46),
    borderRadius: s(16),
    alignItems: "center",
    justifyContent: "center",
  },
  activeBox: {
    backgroundColor: COLORS.primary,
    flexDirection: "row",
    gap: s(5),
    alignItems: "center",
    width: s(90),
  },
  activeText: {
    color: COLORS.onPrimary,
    fontSize: s(14),
    fontWeight: "bold",
  },
});
