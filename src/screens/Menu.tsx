import { StyleSheet, Text, View } from "react-native";
import React from "react";
import Header from "../components/Header";
import { s } from "react-native-size-matters";
import { COLORS } from "../constants/colors";
import AppTextInput from "../components/AppTextInput";

const Menu = () => {
  return (
    <View style={styles.container}>
      <Header />
      <Text style={styles.headerText}>
        What are you craving <Text style={styles.headerTextInner}>today?</Text>
      </Text>
      <AppTextInput/>
    </View>
  );
};

export default Menu;

const styles = StyleSheet.create({
  container: {
    flex: s(1),
    backgroundColor: COLORS.background,
  },
  headerText: {
    paddingHorizontal: s(15),
    paddingBottom: s(5),
    color: COLORS.text,
    fontSize: s(28),
    fontWeight: "bold",
    width: s(220),
  },
  headerTextInner: {
    color: COLORS.primary,
    fontSize: s(28),
    fontWeight: "bold",
  },
});
