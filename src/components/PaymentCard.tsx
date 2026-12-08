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
        {isActive && (
          <View style={styles.checkMark}>
            <Ionicons name="checkmark" size={s(16)} color={COLORS.background} />
          </View>
        )}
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
    paddingTop: s(5)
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
  checkMark: {
    backgroundColor: COLORS.primary,
    height: s(25),
    width: s(25),
    borderRadius: s(15),
    alignItems: "center",
    justifyContent: "center",
    borderColor: COLORS.border,
    borderWidth: s(2),
    position: "absolute",
    top: s(-7),
    right: s(-7),
  },
});
