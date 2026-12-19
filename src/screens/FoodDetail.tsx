import {
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { useState } from "react";
import { s } from "react-native-size-matters";
import { COLORS } from "../constants/colors";
import BackButton from "../components/BackButton";
import FavouriteButton from "../components/FavouriteButton";
import QtyCounter from "../components/QtyCounter";
import Feather from "@expo/vector-icons/Feather";
import { useNavigation, useRoute } from "@react-navigation/native";

const FoodDetail = () => {
  const route = useRoute<any>();
  const { food } = route.params;

  // Food quantity setter and total default
  const [qty, setQty] = useState(1);
  const total = qty * food.price1;
  const navigation = useNavigation<any>();

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={[styles.header, { backgroundColor: food.color }]}>
        <BackButton btn={() => navigation.navigate("MainTabs")} />
        <FavouriteButton />
      </View>
      {/* Food Picture */}
      <View style={[styles.bigSquare, { backgroundColor: food.color }]}>
        <View
          style={[
            styles.smallCircle,
            {
              backgroundColor: food.circleColor,
              borderColor: food.circleBorder,
            },
          ]}
        >
          {food.icon1}
        </View>
      </View>
      {/* Food Details  */}

      <View style={styles.innerContainer}>
        <ScrollView
          showsVerticalScrollIndicator={false}
          contentContainerStyle={{ paddingBottom: s(110) }}
        >
          {/* Tags */}
          <View style={styles.tagContainer}>
            {food.isPopular && (
              <View style={styles.badge}>
                <Text style={styles.batchText}>POPULAR</Text>
              </View>
            )}
            <View style={styles.badge1}>
              <Text style={styles.batchText1}>{food.subTitle}</Text>
            </View>
          </View>
          {/* Content of Food */}
          <View style={styles.textContent}>
            {/* Inner Content */}
            <View style={styles.textInnerContent}>
              <View style={{ width: "70%" }}>
                <Text style={styles.title}>{food.title}</Text>
              </View>
              <View style={{ width: "27%" }}>
                <Text style={styles.price}>Rs {food.price1}</Text>
              </View>
            </View>
            {/* Food Content */}
            <Text style={styles.paraText}>{food.para}</Text>
            {/* Quantity Counter */}
            <QtyCounter
              qty={qty}
              onPlus={() => setQty(qty + 1)}
              onMinus={() => setQty(qty > 1 ? qty - 1 : 1)}
            />
          </View>
        </ScrollView>
        {/* Total and order Button */}
        <View
          style={{
            flexDirection: "row",
            justifyContent: "space-between",
            alignItems: "center",
          }}
        >
          <View>
            <Text style={styles.head}>Total</Text>
            <Text style={styles.subhead}>Rs {total}</Text>
          </View>
          <TouchableOpacity
            style={styles.orderBtn}
            onPress={() =>
              navigation.navigate("Payment", {
                food, qty
              })
            }
          >
            <Text
              style={{
                fontWeight: "bold",
                fontSize: s(16),
                color: COLORS.background,
              }}
            >
              Order Now
            </Text>
            <Feather name="arrow-right" size={24} color={COLORS.background} />
          </TouchableOpacity>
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
  innerContainer: {
    backgroundColor: COLORS.background,
    flex: s(1),
    borderTopLeftRadius: s(30),
    borderTopRightRadius: s(30),
    marginTop: -s(20),
    elevation: s(10),
    paddingVertical: s(20),
    paddingHorizontal: s(15),
  },
  bigSquare: {
    width: "100%",
    height: "35%",
    alignSelf: "center",
    alignItems: "center",
    justifyContent: "center",
    paddingTop: s(10),
    paddingBottom: s(40),
  },
  smallCircle: {
    height: s(190),
    width: s(190),
    borderRadius: s(110),
    borderWidth: s(2),
    alignItems: "center",
    justifyContent: "center",
  },
  header: {
    backgroundColor: "rgba(255,122,26,0.10)",
    flexDirection: "row",
    justifyContent: "space-between",
    paddingTop: s(20),
    alignItems: "center",
    paddingHorizontal: s(15),
  },
  tagContainer: {
    flexDirection: "row",
    width: "100%",
  },
  badge: {
    backgroundColor: COLORS.primary,
    paddingHorizontal: s(7),
    paddingVertical: s(4),
    borderRadius: s(20),
    alignItems: "center",
    justifyContent: "center",
  },
  batchText: {
    color: COLORS.background,
    fontSize: s(13),
    fontWeight: "500",
  },
  badge1: {
    backgroundColor: COLORS.card,
    padding: s(8),
    borderRadius: s(20),
    alignItems: "center",
    justifyContent: "center",
    marginStart: s(5),
    borderWidth: s(2),
    borderColor: COLORS.border,
  },
  batchText1: {
    color: COLORS.textSoft,
    fontSize: s(14),
    fontWeight: "500",
  },
  textContent: {
    marginTop: s(10),
  },
  textInnerContent: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  title: {
    color: COLORS.text,
    fontSize: s(24),
    fontWeight: "bold",
  },
  price: {
    color: COLORS.primary,
    fontSize: s(22),
    fontWeight: "700",
  },
  paraText: {
    fontSize: s(14),
    color: COLORS.textMuted,
    paddingVertical: s(10),
    lineHeight: s(22),
  },
  head: {
    color: COLORS.textMuted,
    fontSize: s(14),
  },
  subhead: {
    color: COLORS.text,
    fontWeight: "bold",
    fontSize: s(20),
  },
  orderBtn: {
    height: s(52),
    width: s(220),
    borderRadius: s(20),
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: COLORS.primary,
    flexDirection: "row",
  },
});
