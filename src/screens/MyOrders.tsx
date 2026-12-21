import { StyleSheet, Text, View } from "react-native";
import React, { useState } from "react";
import { s } from "react-native-size-matters";
import { COLORS } from "../constants/colors";
import TabButton from "../components/TabButton";
import OrderCard from "../components/OrderCard";

const MyOrders = () => {
  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.head}>My Orders</Text>
        <Text style={styles.subHead}>Track, edit or cancel your orders</Text>
      </View>
      <TabButton />
      <OrderCard />
    </View>
  );
};

export default MyOrders;

const styles = StyleSheet.create({
  container: {
    flex: s(1),
    backgroundColor: COLORS.background,
    paddingHorizontal: s(15),
  },
  header: {
    gap: s(5),
  },
  head: {
    fontSize: s(30),
    color: COLORS.text,
    fontWeight: "bold",
    marginTop: s(20),
  },
  subHead: {
    fontSize: s(16),
    color: COLORS.textMuted,
  },
});
