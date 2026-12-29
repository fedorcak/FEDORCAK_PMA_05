import { StatusBar } from "expo-status-bar";
import { use, useState } from "react";
import { TextInput, Button, FlatList } from "react-native";
import { StyleSheet, Text, View } from "react-native";
import { obce } from "./data/obce";
import { Item } from "./src/components/Item";

export default function App() {
  const [text, setText] = useState("");
  const zobrazeneObce = obce.filter(({ nazov }) => nazov.includes(text.trim()));

  //console.log("text: ", text.trim().toLowerCase());
  console.log("zobrazeneobce: ", zobrazeneObce);

  function handleInputText(text) {
    setText(text);
  }

  function onXPress() {
    setText("");
  }

  return (
    <View style={styles.mainContainer}>
      <View style={styles.container}>
        <View>
          <Text style={styles.nadpis}>Obce Prešovského kraja</Text>
          <View style={styles.inputContainer}>
            <TextInput
              onChangeText={handleInputText}
              placeholder="Hľadaj obec…"
              style={styles.input}
              value={text}
            />
            {text != "" ? (
              <Button onPress={onXPress} title="✕" color="#841584" />
            ) : null}
          </View>
        </View>
      </View>

      <View>
        <Text style={styles.najdene}>
          Nájdené: {zobrazeneObce.length} z {obce.length}
        </Text>
      </View>

      <View style={styles.obceContainer}>
        {zobrazeneObce.length == 0 ? (
          <Text style={styles.nothingFound}>Nič sme nenašli pre „{text}“.</Text>
        ) : (
          <FlatList
            data={zobrazeneObce}
            renderItem={({ item }) => (
              <Item nazov={item.nazov} okres={item.okres} />
            )}
            keyExtractor={(item) => item.id}
          />
        )}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  mainContainer: {
    flex: 1,
    padding: 15,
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
  nadpis: {
    textAlign: "center",
  },
  najdene: {
    paddingVertical: 5,
  },
  obceContainer: {
    flex: 2,
    borderWidth: 5,
    color: "#0d0d0d",
    borderStyle: "solid",
    padding: 5,
  },
  nothingFound: {
    textAlign: "center",
  },
});
