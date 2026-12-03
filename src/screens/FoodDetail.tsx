import { StyleSheet, Text, View } from "react-native";
import React from "react";
import { s } from "react-native-size-matters";
import { BurgerIcon } from "../assets/Icons";
import { COLORS } from "../constants/colors";
import BackButton from "../components/BackButton";
import FavouriteButton from "../components/FavouriteButton";

const FoodDetail = () => {
  return (
    <View style={styles.container}>
      {/* Food Picture */}
      <View style={styles.bigSquare}>
        {/* Header */}
        <View style={styles.header}>
          <BackButton />
          <FavouriteButton />
        </View>
        <View style={styles.smallCircle}>
          <BurgerIcon width={s(180)} height={s(180)} />
        </View>
      </View>
    </View>
  );
};

export default FoodDetail;

const styles = StyleSheet.create({
  container: {
    backgroundColor: COLORS.background,
    flex: s(1),
  },
  bigSquare: {
    backgroundColor: "rgba(255,122,26,0.10)",
    width: "100%",
    height: s(300),
    alignSelf: "center",
    alignItems: "center",
    justifyContent: "center",
    paddingTop: s(30),
    paddingBottom: s(10),
  },
  smallCircle: {
    backgroundColor: "rgba(255,122,26,0.18)",
    height: s(220),
    width: s(220),
    borderRadius: s(110),
    borderColor: "rgba(255,122,26,0.35)",
    borderWidth: s(2),
    alignItems: "center",
    justifyContent: "center",
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    paddingVertical: s(20),
    alignItems: "center",
    paddingHorizontal: s(15),
  },
});
