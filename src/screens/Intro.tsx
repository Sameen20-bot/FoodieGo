import {
  FlatList,
  Pressable,
  StyleSheet,
  Text,
  TouchableOpacity,
  useWindowDimensions,
  View,
} from "react-native";
import { COLORS } from "../constants/colors";
import Logo from "../assets/Logo";
import { s } from "react-native-size-matters";
import { BurgerIcon, DrinkIcon, PizzaIcon } from "../assets/Icons";
import { useRef, useState } from "react";
import { Ionicons } from "@expo/vector-icons";
import { useNavigation } from "@react-navigation/native";

const slides = [
  {
    id: 1,
    image: <BurgerIcon width={s(180)} height={s(180)} />,
    title: "Cravings, delivered ",
    innerTitle: "hot.",
    subTitle:
      "Burgers, pizza, drinks and desserts from your favourite kitchen — ordered in a few taps.",
    higlight: "green",
    pillText: "Hot & Fresh",
    cardLabel: "Smash Double",
    cardValue: "Rs 850",
  },
  {
    id: 2,
    image: <PizzaIcon width={s(180)} height={s(180)} />,
    title: "Every craving, one ",
    innerTitle: "menu.",
    subTitle:
      "Burgers, pizza, drinks and desserts — filter by category and find your favourite fast.",
    higlight: "orange",
    pillText: "4 categories",
    cardLabel: "Pepperoni Slice",
    cardValue: "Rs 1200",
  },
  {
    id: 3,
    image: <DrinkIcon width={s(180)} height={s(180)} />,
    title: "Track every ",
    innerTitle: "order.",
    subTitle:
      "See your order status, change the quantity or cancel — all from My Orders.",
    higlight: "green",
    pillText: "Order placed",
    cardLabel: "Order status",
    cardValue: "Preparing",
  },
];

const Intro = () => {
  const { width } = useWindowDimensions();

  const [index, setIndex] = useState(0);

  const navigation = useNavigation<any>();

  const listRef = useRef<FlatList>(null);

  // Next Button Functionality

  const onNext = () => {
    if (index < 2) {
      listRef.current?.scrollToIndex({ index: index + 1 });
      setIndex(index + 1);
    } else {
      navigation.replace("MainTabs");
    }
  };

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <View style={{ flexDirection: "row", alignItems: "center" }}>
          <Logo width={s(40)} height={s(40)} />
          <Text style={styles.heading}>FoodieGo</Text>
        </View>
        <Pressable onPress={() => navigation.replace("MainTabs")}>
          <Text style={styles.skipBtn}>Skip</Text>
        </Pressable>
      </View>
      <FlatList
        ref={listRef}
        data={slides}
        horizontal
        pagingEnabled
        showsVerticalScrollIndicator={false}
        bounces={false}
        onMomentumScrollEnd={(e) => {
          setIndex(Math.round(e.nativeEvent.contentOffset.x / width));
        }}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => (
          <View style={{ width }}>
            {/* Hot and Fresh Tag */}
            <View style={styles.tagOne}>
              <View style={item.id == 2 ? styles.orangeDot : styles.greenDot} />
              <Text style={styles.tagText}>{item.pillText}</Text>
            </View>
            {/* Circles */}
            <View style={styles.bigCircle}>
              <View style={styles.smallCircle}>{item.image}</View>
            </View>
            {/* Smash Double Tag */}
            <View style={styles.tagTwo}>
              <Text style={styles.tagTextSmash}>{item.cardLabel}</Text>
              <Text style={styles.tagPrice}>{item.cardValue}</Text>
            </View>
            {/* Content */}
            <View style={styles.content}>
              <Text style={styles.contentText}>
                {item.title}
                <Text style={styles.innerContentText}>{item.innerTitle}</Text>
              </Text>
              <Text style={styles.paraText}>{item.subTitle}</Text>
            </View>
          </View>
        )}
      />
      {/* Progress Dots */}
      <View style={styles.dotRows}>
        <View style={[styles.dot, index == 0 && styles.activeDot]} />
        <View style={[styles.dot, index == 1 && styles.activeDot]} />
        <View style={[styles.dot, index == 2 && styles.activeDot]} />
      </View>
      {/* Next Button */}
      <TouchableOpacity style={styles.button} onPress={onNext}>
        <Text style={styles.textBtn}>
          {index == 2 ? "Get Started" : "Next"}
        </Text>
        <View>
          <Ionicons
            name="arrow-forward"
            size={s(20)}
            color={COLORS.onPrimary}
          />
        </View>
      </TouchableOpacity>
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
    paddingVertical: s(20),
    alignItems: "center",
    marginBottom: s(40),
    paddingHorizontal: s(15),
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
    left: s(15),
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
  orangeDot: {
    backgroundColor: COLORS.primary,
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
    // width: s(140),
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
  content: {
    width: s(320),
    marginTop: s(40),
    paddingHorizontal: s(15),
  },
  contentText: {
    fontWeight: "bold",
    color: COLORS.text,
    fontSize: s(34),
  },
  innerContentText: {
    fontWeight: "bold",
    color: COLORS.primary,
    fontSize: s(34),
  },
  paraText: {
    color: COLORS.textMuted,
    fontSize: s(14),
  },
  dotRows: {
    position: "absolute",
    bottom: s(90),
    flexDirection: "row",
    paddingHorizontal: s(15),
  },
  dot: {
    backgroundColor: COLORS.textMuted,
    height: s(5),
    width: s(5),
    borderRadius: s(5),
    marginEnd: s(5),
  },
  activeDot: {
    backgroundColor: COLORS.primary,
    height: s(5),
    width: s(22),
    borderRadius: s(5),
    marginEnd: s(5),
  },
  button: {
    flexDirection: "row",
    marginVertical: s(20),
    backgroundColor: COLORS.primary,
    alignItems: "center",
    justifyContent: "center",
    alignSelf: "center",
    width: "90%",
    height: s(40),
    borderRadius: s(15),
  },
  textBtn: {
    color: COLORS.onPrimary,
    fontSize: s(18),
    fontWeight: "bold",
    marginEnd: s(5),
  },
});
