import { StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { BurgerIcon } from "../assets/Icons";
import { s } from "react-native-size-matters";
import { Feather, AntDesign } from "@expo/vector-icons";
import { COLORS } from "../constants/colors";

const OrderCard = () => {
  return (
    <View style={styles.orderBox}>
      {/* Food Order Details */}
      <View>
        <View style={styles.square}>
          <BurgerIcon height={s(40)} width={s(40)} />
        </View>
        <View>
          <Text>Smash Double Burger</Text>
          <Text>Qty 2 . Cash</Text>
          <Text>Rs 1,850</Text>
        </View>
        <View>
          <Text>Preparing</Text>
        </View>
      </View>
      <View>
        <Text>Today, 8:40 PM</Text>
        {/* Edit and Delete Buttons */}
        <View>
          <TouchableOpacity>
            <Feather name="edit-2" size={24} color="black" />
          </TouchableOpacity>
          <TouchableOpacity>
            <AntDesign name="delete" size={24} color="black" />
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
    borderRadius: s(16),
    padding: s(4),
    height: s(150),
    borderWidth: 1,
    borderColor: COLORS.border,
    marginTop: s(20),
  },
  square: {
    height: s(50),
    width: s(50),
    borderRadius: s(20),
    elevation: s(10),
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "rgba(255,122,26,0.18)",
  },
});
