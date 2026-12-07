import { Ionicons } from "@expo/vector-icons";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { s } from "react-native-size-matters";
import { COLORS } from "../constants/colors";

interface PaymentCardProps {
  icon: string;
  type: string;
  onActive: () => void;
  isActive?: boolean;
}

const PaymentCard = ({ icon, type, onActive, isActive }: PaymentCardProps) => {
  return (
    <View style={styles.btn}>
      <TouchableOpacity
        onPress={onActive}
        style={[styles.paymentBtn, isActive && styles.active]}
      >
        <Ionicons name={icon} size={s(22)} color={COLORS.textSoft} />
      </TouchableOpacity>
      <Text style={styles.paymentText}>{type}</Text>
    </View>
  );
};

export default PaymentCard;

const styles = StyleSheet.create({
  btn: {
    alignItems: "center",
    width: s(70),
  },
  paymentBtn: {
    backgroundColor: COLORS.card,
    borderRadius: s(20),
    elevation: s(10),
    borderColor: COLORS.border,
    borderWidth: s(1),
    alignItems: "center",
    justifyContent: "center",
    height: s(70),
    width: s(70),
  },
  paymentText: {
    color: COLORS.text,
    marginTop: s(10),
    fontWeight: "bold",
  },
  active: {
    borderColor: COLORS.primary,
    borderWidth: s(2),
  },
});
