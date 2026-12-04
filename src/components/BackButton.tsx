import { StyleSheet, TouchableOpacity } from "react-native";
import Entypo from "@expo/vector-icons/Entypo";
import { COLORS } from "../constants/colors";
import { s } from "react-native-size-matters";
import { useNavigation } from "@react-navigation/native";

const BackButton = () => {
  const navigation = useNavigation();

  return (
    <TouchableOpacity
      style={styles.backBtn}
      onPress={() => navigation.navigate("MainTabs")}
    >
      <Entypo name="chevron-left" size={24} color={COLORS.text} />
    </TouchableOpacity>
  );
};

export default BackButton;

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
