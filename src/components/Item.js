import { Text, StyleSheet, View } from "react-native";

export const Item = ({ nazov, okres }) => (
  <View style={styles.obec}>
    <Text style={styles.nazov}>{nazov}</Text>
    <Text style={styles.okres}>{okres}</Text>
  </View>
);

const styles = StyleSheet.create({
  obec: {
    borderBottomWidth: 1,
    padding: 5,
  },
  nazov: {
    fontWeight: "bold",
    fontSize: 20,
  },
  okres: {
    fontWeight: "bold",
    color: "#6e5e5e",
  },
});
