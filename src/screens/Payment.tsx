import {
  FlatList,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import BackButton from "../components/BackButton";
import { useNavigation, useRoute } from "@react-navigation/native";
import { COLORS } from "../constants/colors";
import { s } from "react-native-size-matters";
import { BurgerIcon } from "../assets/Icons";
import PaymentCard from "../components/PaymentCard";
import { useState } from "react";

const Payment = () => {
  const navigation = useNavigation<any>();

  const route = useRoute<any>();

  const { food, qty } = route.params;

  const [selected, setSelected] = useState("Cash");

  const delivery = 150;

  const subtotal = qty * food.price1;

  const total = subtotal + delivery;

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
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: s(110) }}
      >
        {/* Order Details */}
        <View style={styles.orderBox}>
          {/* row one */}
          <View style={styles.rowOne}>
            <View
              style={[styles.square, { backgroundColor: food.circleColor }]}
            >
              {food.sIcon}
            </View>
            <View style={styles.content}>
              <Text style={styles.title}>{food.title}</Text>
              <Text style={styles.subtitle}>
                Qty {qty} . {food.price} each
              </Text>
            </View>
            <Text style={styles.priceTotal}>Rs {total}</Text>
          </View>
          {/* row two */}
          <View style={styles.row}>
            <Text style={styles.subtitle}>Subtotal</Text>
            <Text style={styles.subtotal}>Rs {subtotal}</Text>
          </View>
          {/* row three */}
          <View style={styles.row}>
            <Text style={styles.subtitle}>Delivery</Text>
            <Text style={styles.subtotal}>Rs {delivery}</Text>
          </View>
          {/* row four */}
          <View style={styles.row}>
            <Text style={styles.subtotal}>Total</Text>
            <Text style={styles.totalPrice}>Rs {total}</Text>
          </View>
        </View>
        {/* Payment Methods  */}
        <Text style={styles.paymentHeading}>Payment method</Text>
        <FlatList
          data={paymentData}
          horizontal={true}
          style={{ flexGrow: 0 }}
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
        {/* Note for the rider */}
        <View>
          <Text style={styles.noteText}>Note for the rider (optional)</Text>
          <TextInput
            style={styles.riderInputNote}
            placeholder="e.g. Ring the bell twice"
            placeholderTextColor={COLORS.placeholder}
          />
        </View>
      </ScrollView>
      {/* Confirm Order Button */}
      <View
        style={{
          position: "absolute",
          bottom: s(10),
          left: s(15),
          right: s(15),
          alignItems: "center",
        }}
      >
        <TouchableOpacity
          style={styles.orderBtn}
          onPress={() => navigation.navigate("Payment")}
        >
          <Text
            style={{
              fontWeight: "bold",
              fontSize: s(18),
              color: COLORS.background,
            }}
          >
            Confirm Order . Rs {total}
          </Text>
        </TouchableOpacity>
        {/* Paying Method Text */}
        <Text style={styles.payMethodText}>Paying with {selected}</Text>
      </View>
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
    fontSize: s(24),
    fontWeight: "bold",
    marginStart: s(15),
  },
  orderBox: {
    backgroundColor: COLORS.card,
    width: "100%",
    borderRadius: s(30),
    paddingHorizontal: s(15),
    paddingVertical: s(10),
    elevation: s(10),
    borderColor: COLORS.border,
    borderWidth: s(1),
  },
  square: {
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
    justifyContent: "space-between",
    borderBottomColor: COLORS.borderLight,
    borderBottomWidth: s(1),
    paddingBottom: s(15),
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
    marginVertical: s(15),
  },
  noteText: {
    fontSize: s(15),
    color: COLORS.textSoft,
    paddingTop: s(12),
    fontWeight: "bold",
  },
  riderInputNote: {
    backgroundColor: COLORS.card,
    borderWidth: s(2),
    borderColor: COLORS.border,
    flexDirection: "row",
    height: s(50),
    width: "100%",
    borderRadius: s(20),
    alignItems: "center",
    gap: s(10),
    paddingHorizontal: s(15),
    fontSize: s(15),
    marginTop: s(8),
  },
  payMethodText: {
    textAlign: "center",
    fontSize: s(14),
    color: COLORS.textMuted,
  },
  orderBtn: {
    height: s(52),
    width: "100%",
    borderRadius: s(20),
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: COLORS.primary,
    flexDirection: "row",
    marginVertical: s(10),
  },
});
