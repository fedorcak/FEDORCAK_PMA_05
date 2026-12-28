import { StatusBar } from "expo-status-bar";
import { use, useState } from "react";
import { TextInput, Button } from "react-native";
import { StyleSheet, Text, View } from "react-native";
import { obce } from "./data/obce";

export default function App() {
  const [text, setText] = useState("");
  const zobrazeneObce = obce.filter(({ nazov }) => nazov.includes(text));

  function handleInputText(text) {
    setText(text);
  }

  function onXPress() {
    setText("");
  }

  return (
    <View style={styles.mainContainer}>
      <View style={styles.container}>
        <Text>Obce Prešovského kraja</Text>
        <View style={styles.inputContainer}>
          <TextInput
            onChangeText={handleInputText}
            placeholder="Hľadaj obec…"
            style={styles.input}
          />
          {text != "" ? (
            <Button onPress={onXPress} title="✕" color="#841584" />
          ) : null}
        </View>
        <View>
          <Text>Nájdené: {zobrazeneObce.length} z 30</Text>
        </View>
      </View>

      <View style={styles.obceContainer}>
        {zobrazeneObce.map((obec) => (
          <View style={styles.obce}>
            <Text>{obec.nazov}</Text>
            <Text>{obec.okres}</Text>
          </View>
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  mainContainer: {
    flex: 1,
  },
  container: {
    flex: 1,
    justifyContent: "center",
  },
  inputContainer: {
    flex: 1,
    justifyContent: "space-between",
    alignItems: "center",
    flexDirection: "row",
    paddingHorizontal: 20,
  },
  input: {
    borderWidth: 1,
    width: "80%",
  },
  obce: {
    flex: 1,
    flexDirection: "column",
    borderWidth: 1,
  },
  obceContainer: {
    flex: 3,
    borderWidth: 2,
    borderColor: "#ff9900",
    color: "#0d0d0d",
  },
});
