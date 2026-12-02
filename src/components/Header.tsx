import { StyleSheet, Text, TouchableOpacity, View } from "react-native";
import React from "react";
import { s } from "react-native-size-matters";
import { MaterialCommunityIcons, FontAwesome5 } from "@expo/vector-icons";
import { COLORS } from "../constants/colors";

const Header = () => {
  return (
    <View style={styles.container}>
      <View>
        <Text style={styles.deliverText}>Deliver to</Text>
        <View style={{ flexDirection: "row", alignItems: "center" }}>
          <MaterialCommunityIcons
            name="map-marker-radius-outline"
            size={27}
            color={COLORS.primary}
          />
          <Text style={styles.text}>Home</Text>
        </View>
      </View>
      <TouchableOpacity style={styles.btn}>
        <FontAwesome5 name="bell" size={24} color={COLORS.text} />
      </TouchableOpacity>
    </View>
  );
};

export default Header;

const styles = StyleSheet.create({
  container: {
    backgroundColor: COLORS.background,
    flexDirection: "row",
    justifyContent: "space-between",
    paddingHorizontal: s(15),
    paddingVertical: s(20),
    alignItems: "center",
  },
  deliverText: {
    fontSize: s(16),
    color: COLORS.textMuted,
    marginBottom: s(5),
  },
  text: {
    color: COLORS.text,
    fontSize: s(18),
    fontWeight: "bold",
    marginStart: s(5),
  },
  btn: {
    height: s(50),
    width: s(50),
    borderRadius: s(20),
    borderWidth: s(2),
    borderColor: COLORS.borderLight,
    backgroundColor: COLORS.card,
    alignItems: "center",
    justifyContent: "center",
  },
});
