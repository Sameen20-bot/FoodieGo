import {
  FlatList,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { category } from "../constants/categories";
import { COLORS } from "../constants/colors";
import { s } from "react-native-size-matters";
import { useState } from "react";

const CategoryTabs = () => {
  const [selectionMethod, setSelectionMethod] = useState("All");

  return (
    <View style={{ paddingHorizontal: s(15) }}>
      <FlatList
        data={category}
        keyExtractor={(item) => item}
        horizontal={true}
        showsHorizontalScrollIndicator={false}
        renderItem={({ item }) => (
          <TouchableOpacity
            style={[styles.btn, selectionMethod == item && styles.activeBtn]}
            onPress={() => setSelectionMethod(item)}
          >
            <Text style={styles.text}>{item}</Text>
          </TouchableOpacity>
        )}
      />
    </View>
  );
};

export default CategoryTabs;

const styles = StyleSheet.create({
  btn: {
    backgroundColor: COLORS.card,
    borderWidth: s(2),
    borderColor: COLORS.border,
    marginEnd: s(8),
    height: s(40),
    paddingHorizontal: s(20),
    borderRadius: s(15),
    alignItems: "center",
    justifyContent: "center",
  },
  activeBtn: {
    backgroundColor: COLORS.primary,
  },
  text: {
    color: COLORS.text,
    fontSize: s(16),
  },
});
