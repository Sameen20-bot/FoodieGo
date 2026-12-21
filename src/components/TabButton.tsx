import { StyleSheet, Text, TouchableOpacity, View } from "react-native";
import React, { useState } from "react";
import { COLORS } from "../constants/colors";
import { s } from "react-native-size-matters";

const TabButton = () => {
  const [tab, setTab] = useState("Active");
  return (
    <View style={styles.tabBox}>
      {["Active", "Past"].map((name) => (
        <TouchableOpacity
          key={name}
          style={[styles.tabBtn, tab === name && styles.tabActive]}
          onPress={() => setTab(name)}
        >
          <Text style={[styles.tabText, tab === name && styles.tabTextActive]}>
            {name}
          </Text>
        </TouchableOpacity>
      ))}
    </View>
  );
};

export default TabButton;

const styles = StyleSheet.create({
  tabBox: {
    flexDirection: "row",
    backgroundColor: COLORS.card,
    borderRadius: s(16),
    padding: s(4),
    height: s(48),
    borderWidth: 1,
    borderColor: COLORS.border,
    marginTop: s(20),
  },
  tabBtn: {
    flex: 1,
    borderRadius: s(12),
    alignItems: "center",
    justifyContent: "center",
  },
  tabActive: { backgroundColor: COLORS.primary },
  tabText: { color: COLORS.textMuted, fontSize: s(14), fontWeight: "600" },
  tabTextActive: { color: COLORS.onPrimary, fontWeight: "bold" },
});
