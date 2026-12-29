import { Text, StyleSheet, View } from "react-native";

export const Item = ({ nazov, okres }) => (
  <View style={styles.obec}>
    <Text>{nazov}</Text>
    <Text>{okres}</Text>
  </View>
);

const styles = StyleSheet.create({
  obec: {
    borderBottomWidth: 1,
    padding: 5,
  },
});
