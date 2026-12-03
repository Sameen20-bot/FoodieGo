import { StyleSheet, TouchableOpacity } from "react-native";
import { COLORS } from "../constants/colors";
import { s } from "react-native-size-matters";
import { Ionicons } from "@expo/vector-icons";

const FavouriteButton = () => {
  return (
    <TouchableOpacity style={styles.backBtn}>
      <Ionicons name="heart" size={s(20)} color={COLORS.primary} />
    </TouchableOpacity>
  );
};

export default FavouriteButton;

const styles = StyleSheet.create({
  backBtn: {
    alignItems: "center",
    justifyContent: "center",
    height: s(50),
    width: s(50),
    borderRadius: s(15),
    borderWidth: s(2),
    borderColor: COLORS.borderLight,
    backgroundColor: COLORS.card,
  },
});
