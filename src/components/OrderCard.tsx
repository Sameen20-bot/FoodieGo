import { StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { BurgerIcon } from "../assets/Icons";
import { s } from "react-native-size-matters";
import { Feather, AntDesign } from "@expo/vector-icons";
import { COLORS } from "../constants/colors";

const OrderCard = () => {
  return (
    <View style={styles.orderBox}>
      {/* Food Order Details */}
      <View style={styles.rowOne}>
        <View style={styles.square}>
          <BurgerIcon height={s(50)} width={s(50)} />
        </View>
        <View
          style={{
            marginStart: s(10),
          }}
        >
          <Text style={styles.title}>Smash Double Burger</Text>
          <Text style={styles.subtitle}>Qty 2 . Cash</Text>
          <Text style={styles.totalPrice}>Rs 1,850</Text>
        </View>
        <View style={styles.tag}>
          <Text style={styles.tagText}>Preparing</Text>
        </View>
      </View>
      {/* Manage Food Order */}
      <View style={styles.rowTwo}>
        <Text style={styles.subtitle}>Today, 8:40 PM</Text>
        {/* Edit and Delete Buttons */}
        <View style={styles.subRowTwo}>
          <TouchableOpacity style={styles.editButton}>
            <Feather name="edit-2" size={20} color={COLORS.text} />
          </TouchableOpacity>
          <TouchableOpacity style={styles.deleteButton}>
            <AntDesign name="delete" size={20} color={COLORS.dangerText} />
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
};

export default OrderCard;

const styles = StyleSheet.create({
  orderBox: {
    backgroundColor: COLORS.card,
    width: "100%",
    borderRadius: s(30),
    paddingHorizontal: s(15),
    paddingVertical: s(10),
    elevation: s(10),
    borderColor: COLORS.border,
    borderWidth: s(1),
    marginTop: s(20),
  },
  square: {
    height: s(60),
    width: s(60),
    borderRadius: s(20),
    elevation: s(10),
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "rgba(255,122,26,0.18)",
  },
  rowOne: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    borderBottomColor: COLORS.borderLight,
    borderBottomWidth: s(1),
    paddingBottom: s(15),
  },
  title: {
    color: COLORS.text,
    fontSize: s(16),
    fontWeight: "bold",
  },
  subtitle: {
    color: COLORS.textMuted,
    fontSize: s(15),
  },
  totalPrice: {
    color: COLORS.primary,
    fontWeight: "bold",
    fontSize: s(18),
  },
  rowTwo: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingVertical: s(13),
  },
  tag: {
    backgroundColor: "rgba(255,122,26,0.18)",
    paddingHorizontal: s(6),
    paddingVertical: s(5),
    borderRadius: s(15),
  },
  tagText: {
    color: COLORS.warningText,
    fontSize: s(12),
    fontWeight: "bold",
  },
  subRowTwo: {
    flexDirection: "row",
    gap: s(10),
  },
  editButton: {
    height: s(45),
    width: s(45),
    borderRadius: s(18),
    borderColor: COLORS.borderLight,
    backgroundColor: COLORS.cardLight,
    borderWidth: s(1),
    alignItems: "center",
    justifyContent: "center",
  },
  deleteButton: {
    height: s(45),
    width: s(45),
    borderRadius: s(18),
    borderColor: COLORS.dangerText,
    backgroundColor: COLORS.dangerTint,
    borderWidth: s(1),
    alignItems: "center",
    justifyContent: "center",
  },
});
