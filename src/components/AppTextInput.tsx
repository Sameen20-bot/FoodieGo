import {
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import React from "react";
import { Ionicons } from "@expo/vector-icons";
import { s } from "react-native-size-matters";
import { COLORS } from "../constants/colors";

const AppTextInput = () => {
  return (
    <View style={styles.container}>
      <View style={styles.searchBox}>
        <Ionicons name="search" size={s(20)} color={COLORS.textMuted} />
        <TextInput
          style={styles.searchInput}
          placeholder="Search burgers, pizza..."
          placeholderTextColor={COLORS.placeholder}
        />
      </View>
      <TouchableOpacity style={styles.filter}>
        <Ionicons
          name="options-outline"
          size={s(27)}
          color={COLORS.onPrimary}
        />
      </TouchableOpacity>
    </View>
  );
};

export default AppTextInput;

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    paddingHorizontal: s(15),
    marginVertical: s(15),
  },
  searchBox: {
    backgroundColor: COLORS.card,
    borderWidth: s(2),
    borderColor: COLORS.border,
    flexDirection: "row",
    height: s(50),
    width: "82%",
    borderRadius: s(20),
    alignItems: "center",
    gap: s(10),
    paddingHorizontal: s(15),
  },
  searchInput: {
    flex: s(1),
    color: COLORS.text,
    fontSize: s(14),
  },
  filter: {
    height: s(50),
    width: s(50),
    borderRadius: s(20),
    backgroundColor: COLORS.primary,
    alignItems: "center",
    justifyContent: "center",
    marginStart: s(10),
  },
});
