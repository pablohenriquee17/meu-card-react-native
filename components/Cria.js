import React from "react";
import { View, Image, StyleSheet } from "react-native";

export default function Cria() {
  return (
    <View style={styles.forma}>
      <Image
        source={require("../assets/foto.png")} // sua imagem aqui
        style={styles.imagem}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  forma: {
    borderColor: "#bae6fd", // azul bonito na borda
    borderRadius: 80,
    borderWidth: 2,
    backgroundColor: "#bae6fd", // 🔥 azul clarinho
    width: 100,
    height: 100,
    marginTop: 10,
    overflow: "hidden",
    justifyContent: "center",
    alignItems: "center",
  },
  imagem: {
    width: "100%",
    height: "100%",
  },
});