import { StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { Entypo } from "@expo/vector-icons";
import { COLORS } from "../constants/colors";
import { s } from "react-native-size-matters";

interface QtyCounterProps {
  qty: number;
  onPlus: () => void;
  onMinus: () => void;
}

const QtyCounter = ({ qty, onPlus, onMinus }: QtyCounterProps) => {
  return (
    <View style={styles.container}>
      {/* Quantity Text */}
      <View>
        <Text style={styles.head}>Quantity</Text>
        <Text style={styles.subhead}>How many?</Text>
      </View>
      {/* Counter Handler */}
      <View style={styles.counterContainer}>
        <TouchableOpacity style={styles.minButton} onPress={onMinus}>
          <Entypo name="minus" size={20} color={COLORS.text} />
        </TouchableOpacity>
        <Text style={styles.qtyText}>{qty}</Text>
        <TouchableOpacity style={styles.addButton} onPress={onPlus}>
          <Entypo name="plus" size={20} color={COLORS.background} />
        </TouchableOpacity>
      </View>
    </View>
  );
};

export default QtyCounter;

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    backgroundColor: COLORS.card,
    borderWidth: s(2),
    elevation: s(10),
    borderColor: COLORS.border,
    borderRadius: s(20),
    padding: s(15),
  },
  head: {
    color: COLORS.textMuted,
    fontSize: s(14),
  },
  subhead: {
    color: COLORS.text,
    fontWeight: "bold",
    fontSize: s(16),
  },
  counterContainer: {
    flexDirection: "row",
    gap: s(15),
    alignItems: "center",
  },
  addButton: {
    height: s(42),
    width: s(42),
    borderRadius: s(10),
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: COLORS.primary,
  },
  qtyText: {
    color: COLORS.text,
    fontSize: s(24),
    fontWeight: "bold",
  },
  minButton: {
    height: s(42),
    width: s(42),
    borderRadius: s(10),
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: COLORS.cardLight,
    borderWidth: s(2),
    borderColor: COLORS.borderLight,
  },
});
