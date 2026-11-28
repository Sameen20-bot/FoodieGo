import { Pressable, StyleSheet, Text, View } from "react-native";
import { COLORS } from "../constants/colors";
import Logo from "../assets/Logo";
import { s } from "react-native-size-matters";
import { BurgerIcon } from "../assets/Icons";

const Intro = () => {
  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <View style={{ flexDirection: "row", alignItems: "center" }}>
          <Logo width={s(40)} height={s(40)} />
          <Text style={styles.heading}>FoodieGo</Text>
        </View>
        <Pressable>
          <Text style={styles.skipBtn}>Skip</Text>
        </Pressable>
      </View>
      {/* Hot and Fresh Tag */}
      <View style={styles.tagOne}>
        <View style={styles.greenDot} />
        <Text style={styles.tagText}>Hot & Fresh</Text>
      </View>
      {/* Circles */}
      <View style={styles.bigCircle}>
        <View style={styles.smallCircle}>
          <BurgerIcon width={s(180)} height={s(180)} />
        </View>
      </View>
      {/* Smash Double Tag */}
      <View style={styles.tagTwo}>
        <Text style={styles.tagTextSmash}>Smash Double</Text>
        <Text style={styles.tagPrice}>Rs 850</Text>
      </View>
      {/* Content */}
      <View>
        <Text>
          Cravings, delivered <Text>hot.</Text>
        </Text>
        <Text>
          Burgers, pizza, drinks and desserts from your favourite kitchen —
          ordered in a few taps.
        </Text>
      </View>
    </View>
  );
};

export default Intro;

const styles = StyleSheet.create({
  container: {
    backgroundColor: COLORS.background,
    flex: 1,
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    paddingHorizontal: s(15),
    paddingVertical: s(20),
    alignItems: "center",
    marginBottom: s(40),
  },
  heading: {
    fontSize: s(24),
    fontWeight: "bold",
    color: COLORS.text,
    marginStart: s(10),
  },
  skipBtn: {
    color: COLORS.textMuted,
    fontSize: s(16),
  },
  bigCircle: {
    backgroundColor: "rgba(255,122,26,0.10)",
    height: s(280),
    width: s(280),
    borderRadius: s(150),
    alignSelf: "center",
    alignItems: "center",
    justifyContent: "center",
  },
  smallCircle: {
    backgroundColor: "rgba(255,122,26,0.18)",
    height: s(220),
    width: s(220),
    borderRadius: s(110),
    borderColor: "rgba(255,122,26,0.35)",
    borderWidth: s(2),
    alignItems: "center",
    justifyContent: "center",
  },
  tagOne: {
    position: "absolute",
    backgroundColor: COLORS.card,
    borderColor: COLORS.border,
    borderWidth: s(2),
    width: s(140),
    height: s(40),
    borderRadius: s(25),
    flexDirection: "row",
    left: s(20),
    top: s(90),
    alignItems: "center",
    justifyContent: "center",
    padding: s(5),
  },
  greenDot: {
    backgroundColor: COLORS.success,
    height: s(10),
    width: s(10),
    borderRadius: s(5),
  },
  tagText: {
    fontWeight: "bold",
    color: COLORS.text,
    fontSize: s(16),
    marginStart: s(9),
  },
  tagTwo: {
    position: "absolute",
    backgroundColor: COLORS.card,
    borderColor: COLORS.border,
    borderWidth: s(2),
    width: s(140),
    height: s(70),
    borderRadius: s(25),
    right: s(20),
    bottom: s(220),
    justifyContent: "center",
    padding: s(8),
  },
  tagTextSmash: {
    color: COLORS.textMuted,
    fontSize: s(16),
    marginStart: s(9),
  },
  tagPrice: {
    fontWeight: "bold",
    color: COLORS.primary,
    fontSize: s(16),
    marginStart: s(9),
  },
});
