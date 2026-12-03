import { StyleSheet, Text, TouchableOpacity, View } from "react-native";
import Entypo from "@expo/vector-icons/Entypo";
import { BurgerIcon } from "../assets/Icons";
import { s } from "react-native-size-matters";
import { COLORS } from "../constants/colors";
import { ReactNode } from "react";

interface FoodCardProps {
  icon: ReactNode;
  title: string;
  subTitle: string;
  price: string;
  isPopular: boolean;
}
const FoodCard = ({
  icon,
  title,
  subTitle,
  price,
  isPopular,
}: FoodCardProps) => {
  return (
    <TouchableOpacity style={styles.box}>
      {/* Inner Box */}
      <View style={styles.innerBox}>{icon}</View>
      {/* Content */}
      <View style={styles.content}>
        <Text style={styles.head}>{title}</Text>
        <Text style={styles.subHead}>{subTitle}</Text>
      </View>
      {/* Price and Add On */}
      <View
        style={{
          flexDirection: "row",
          justifyContent: "space-between",
          alignItems: "center",
        }}
      >
        <Text style={styles.price}>{price}</Text>
        <TouchableOpacity style={styles.addButton}>
          <Entypo name="plus" size={20} color={COLORS.background} />
        </TouchableOpacity>
      </View>
    </TouchableOpacity>
  );
};

export default FoodCard;

const styles = StyleSheet.create({
  box: {
    height: s(220),
    width: s(170),
    backgroundColor: COLORS.card,
    elevation: s(10),
    borderWidth: s(2),
    borderColor: COLORS.border,
    borderRadius: s(20),
    padding: s(10),
  },
  innerBox: {
    backgroundColor: COLORS.burgerBg,
    height: s(100),
    borderRadius: s(20),
    alignItems: "center",
    justifyContent: "center",
  },
  content: {
    marginTop: s(8),
    marginStart: s(5),
    marginBottom: s(10),
  },
  head: {
    fontSize: s(18),
    color: "#fff",
    fontWeight: "bold",
  },
  subHead: {
    fontSize: s(14),
    color: COLORS.textMuted,
  },
  price: {
    fontSize: s(18),
    color: COLORS.primary,
    fontWeight: "bold",
    marginStart: s(5),
  },
  addButton: {
    height: s(32),
    width: s(32),
    borderRadius: s(10),
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: COLORS.primary,
  },
});
