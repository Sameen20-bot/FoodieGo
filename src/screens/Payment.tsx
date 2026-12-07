import { FlatList, StyleSheet, Text, View } from "react-native";
import BackButton from "../components/BackButton";
import { useNavigation } from "@react-navigation/native";
import { COLORS } from "../constants/colors";
import { s } from "react-native-size-matters";
import { BurgerIcon } from "../assets/Icons";
import PaymentCard from "../components/PaymentCard";
import { useState } from "react";

const Payment = () => {
  const navigation = useNavigation();

  const [selected, setSelected] = useState("Cash");

  const paymentData = [
    {
      id: 1,
      icon: "cash-outline",
      type: "Cash",
    },
    {
      id: 2,
      icon: "card-outline",
      type: "Visa",
    },
    {
      id: 3,
      icon: "card-outline",
      type: "Mastercard",
    },
    {
      id: 4,
      icon: "wallet-outline",
      type: "PayPal",
    },
  ];

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <BackButton btn={() => navigation.goBack()} />
        <Text style={styles.headerText}>Checkout</Text>
      </View>
      {/* Order Details */}
      <View style={styles.orderBox}>
        {/* row one */}
        <View style={styles.rowOne}>
          <View style={styles.square}>
            <BurgerIcon height={s(40)} width={s(40)} />
          </View>
          <View style={styles.content}>
            <Text style={styles.title}>Smash Double Burger</Text>
            <Text style={styles.subtitle}>Qty 2 . Rs 850 each</Text>
          </View>
          <Text style={styles.priceTotal}>Rs 1,700</Text>
        </View>
        {/* row two */}
        <View style={styles.row}>
          <Text style={styles.subtitle}>Subtotal</Text>
          <Text style={styles.subtotal}>Rs 1,700</Text>
        </View>
        {/* row three */}
        <View style={styles.row}>
          <Text style={styles.subtitle}>Delivery</Text>
          <Text style={styles.subtotal}>Rs 150</Text>
        </View>
        {/* row four */}
        <View style={styles.row}>
          <Text style={styles.subtotal}>Total</Text>
          <Text style={styles.totalPrice}>Rs 1,850</Text>
        </View>
      </View>
      {/* Payment Methods  */}
      <Text style={styles.paymentHeading}>Payment method</Text>
      <FlatList
        data={paymentData}
        horizontal={true}
        contentContainerStyle={{
          gap: s(10),
        }}
        showsHorizontalScrollIndicator={false}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => (
          <PaymentCard
            icon={item.icon}
            type={item.type}
            onActive={() => setSelected(item.type)}
            isActive={selected == item.type}
          />
        )}
      />
    </View>
  );
};

export default Payment;

const styles = StyleSheet.create({
  container: {
    backgroundColor: COLORS.background,
    flex: s(1),
    paddingHorizontal: s(15),
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: s(20),
  },
  headerText: {
    color: COLORS.text,
    fontSize: s(28),
    fontWeight: "bold",
    marginStart: s(15),
  },
  orderBox: {
    backgroundColor: COLORS.card,
    width: "100%",
    borderRadius: s(30),
    padding: s(15),
    elevation: s(10),
    borderColor: COLORS.border,
    borderWidth: s(1),
  },
  square: {
    backgroundColor: "rgba(255,122,26,0.18)",
    height: s(50),
    width: s(50),
    borderRadius: s(20),
    elevation: s(10),
    alignItems: "center",
    justifyContent: "center",
  },
  rowOne: {
    flexDirection: "row",
    alignItems: "center",
    borderBottomColor: COLORS.borderLight,
    borderBottomWidth: s(1),
    paddingVertical: s(15),
  },
  content: {
    marginStart: s(7),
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
  priceTotal: {
    color: COLORS.text,
    fontSize: s(16),
    fontWeight: "bold",
    marginStart: s(10),
  },
  row: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingTop: s(10),
  },
  subtotal: {
    color: COLORS.text,
    fontSize: s(15),
    fontWeight: "bold",
  },
  totalPrice: {
    color: COLORS.primary,
    fontWeight: "bold",
    fontSize: s(20),
  },
  paymentHeading: {
    color: COLORS.text,
    fontSize: s(20),
    fontWeight: "bold",
    paddingVertical: s(15),
  },
});
