import { useState } from "react";
import { FlatList, Pressable, StyleSheet, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import MenuCard from "../components/MenuCard";

const menu = [
  { id: "1", name: "Karak Chai", price: 220, details: "Strong spiced tea with milk" },
  { id: "2", name: "Anda Paratha Wrap", price: 280 },
  { id: "3", name: "Iced Spanish Latte", price: 450, details: "Chilled espresso with condensed milk" },
  { id: "4", name: "Loaded Tikka Fries", price: 390 },
  { id: "5", name: "Nutella Malai Bun", price: 320, details: "Warm bun with cream and Nutella" },
];

export default function MenuScreen() {
  const [count, setCount] = useState(0);
  const [total, setTotal] = useState(0);

  function handleAddItem(price) {
    setCount((c) => c + 1);
    setTotal((t) => t + price);
  }

  function handleClear() {
    setCount(0);
    setTotal(0);
  }

  return (
    <SafeAreaView style={styles.screen}>
      <View style={styles.container}>
        <Text style={styles.title}>Final Bucks</Text>
        <Text style={styles.countText}>{menu.length} items on the menu</Text>

        <FlatList
          style={styles.list}
          data={menu}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => (
            <MenuCard
              name={item.name}
              price={item.price}
              details={item.details}
              onPress={() => handleAddItem(item.price)}
            />
          )}
          ListEmptyComponent={<Text style={styles.emptyText}>No items found</Text>}
        />

        <View style={styles.footer}>
          <View style={styles.summaryRow}>
            <Text style={styles.footerText}>Items: {count}</Text>
            <Text style={styles.footerText}>Total: Rs. {total}</Text>
          </View>
          <Pressable style={styles.clearButton} onPress={handleClear}>
            <Text style={styles.clearButtonText}>Clear Order</Text>
          </Pressable>
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: "#faf7f2",
  },
  container: {
    flex: 1,
    width: "100%",
    maxWidth: 520,
    alignSelf: "center",
    paddingTop: 16,
    paddingHorizontal: 16,
    paddingBottom: 16,
  },
  title: {
    fontSize: 26,
    fontWeight: "bold",
    color: "#33221c",
    marginBottom: 4,
  },
  countText: {
    fontSize: 14,
    color: "#776b63",
    marginBottom: 14,
  },
  list: {
    flex: 1,
  },
  emptyText: {
    textAlign: "center",
    marginTop: 40,
    color: "#776b63",
  },
  footer: {
    backgroundColor: "#fff",
    borderWidth: 1,
    borderColor: "#e6dcd0",
    borderRadius: 10,
    padding: 14,
    marginTop: 8,
  },
  summaryRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 10,
  },
  footerText: {
    fontSize: 16,
    fontWeight: "600",
    color: "#33221c",
  },
  clearButton: {
    backgroundColor: "#7a3e1d",
    padding: 12,
    borderRadius: 8,
    alignItems: "center",
  },
  clearButtonText: {
    color: "#fff",
    fontWeight: "600",
  },
});
