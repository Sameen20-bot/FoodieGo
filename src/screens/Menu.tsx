import {
  FlatList,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import Header from "../components/Header";
import { s } from "react-native-size-matters";
import { COLORS } from "../constants/colors";
import AppTextInput from "../components/AppTextInput";
import CategoryTabs from "../components/CategoryTabs";
import FoodCard from "../components/FoodCard";
import { BurgerIcon, DonutIcon, DrinkIcon, PizzaIcon } from "../assets/Icons";

const foodData = [
  {
    id: 1,
    icon: <BurgerIcon height={s(90)} width={s(90)} />,
    title: "Smash Double",
    subTitle: "Burgers",
    price: "Rs 850",
    isPopular: true,
    color: COLORS.burgerBg,
  },
  {
    id: 2,
    icon: <PizzaIcon height={s(90)} width={s(90)} />,
    title: "Pepperoni Slice",
    subTitle: "Pizza",
    price: "Rs 1,200",
    isPopular: false,
    color: COLORS.pizzaBg,
  },
  {
    id: 3,
    icon: <DrinkIcon height={s(90)} width={s(90)} />,
    title: "Mango Cooler",
    subTitle: "Drinks",
    price: "Rs 350",
    isPopular: false,
    color: COLORS.drinkBg,
  },
  {
    id: 4,
    icon: <DonutIcon height={s(90)} width={s(90)} />,
    title: "Berry Donut",
    subTitle: "Desserts",
    price: "Rs 280",
    isPopular: false,
    color: COLORS.dessertBg,
  },
];

const Menu = () => {
  return (
    <View style={styles.container}>
      {/* Header */}
      <Header />
      <Text style={styles.headerText}>
        What are you craving <Text style={styles.headerTextInner}>today?</Text>
      </Text>
      {/* Search, filter and tabs */}
      <AppTextInput />
      <CategoryTabs />
      {/* Popular Row */}
      <View style={styles.popularRow}>
        <Text style={styles.textPopular}>Popular Now</Text>
        <TouchableOpacity>
          <Text style={styles.textAll}>See All</Text>
        </TouchableOpacity>
      </View>
      {/* Food Card List */}
      <FlatList
        data={foodData}
        numColumns={2}
        columnWrapperStyle={{ gap: s(15) }}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{
          paddingHorizontal: s(15),
          paddingBottom: s(110),
          gap: s(15),
        }}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => (
          <FoodCard
            icon={item.icon}
            title={item.title}
            subTitle={item.subTitle}
            price={item.price}
            isPopular={item.isPopular}
            color={item.color}
          />
        )}
      />
    </View>
  );
};

export default Menu;

const styles = StyleSheet.create({
  container: {
    flex: s(1),
    backgroundColor: COLORS.background,
  },
  headerText: {
    paddingHorizontal: s(15),
    paddingBottom: s(5),
    color: COLORS.text,
    fontSize: s(28),
    fontWeight: "bold",
    width: s(220),
  },
  headerTextInner: {
    color: COLORS.primary,
    fontSize: s(28),
    fontWeight: "bold",
  },
  popularRow: {
    flexDirection: "row",
    paddingHorizontal: s(15),
    justifyContent: "space-between",
    marginVertical: s(12),
    alignItems: "center",
  },
  textPopular: {
    fontSize: s(22),
    fontWeight: "bold",
    color: COLORS.text,
  },
  textAll: {
    fontSize: s(16),
    fontWeight: "500",
    color: COLORS.primary,
  },
});
