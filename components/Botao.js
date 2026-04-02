import {Text, View, StyleSheet, Pressable, Linking} from "react-native";

export default function Botao ({title, url}) {
  function abrirLink() {
    Linking.openURL(url);
  }

  return (
    <Pressable onPress = {abrirLink} style = {styles.btn}>
        <Text style={styles.text}>{title}</Text>
    </Pressable>
  )
}

const styles = StyleSheet.create ({
  btn: {
    alignItems: "center",
    backgroundColor: "white",
    borderColor: "#bae6fd",
    borderRadius: 80,
    borderWidth: 2,
    padding: 15,
    marginBottom: 10,
    width: "250%"
  },

  text: {
    color: "#bae6fd",
    fontWeight: "bold"
  }
})
