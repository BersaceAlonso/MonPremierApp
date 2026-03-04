import { View, Image, Text, StyleSheet } from "react-native";

export default function App() {
  return (
    <View style={styles.container}>
      {/* Image locale : utilise require() avec le chemin relatif */}
      <Image
        source={require("./assets/icon.png")} // Chemin depuis App.js
        style={styles.imageLocale}
      />

      {/* Image distante : utilise un objet { uri: '...' } */}
      {/* Obligatoire : spécifier width et height pour les images distantes */}
      <Image
        source={{ uri: "https://picsum.photos/200" }}
        style={styles.imageDistante}
      />

      {/* resizeMode contrôle comment l'image remplit son conteneur */}
      <Image
        source={{ uri: "https://picsum.photos/400/200" }}
        style={styles.imageCover}
        resizeMode="cover" // 'cover', 'contain', 'stretch', 'center'
      />

      <Text style={styles.legende}>
        cover = remplit sans déformer (peut rogner)
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    alignItems: "center",
    justifyContent: "center",
    gap: 16,
  },

  imageLocale: {
    width: 80,
    height: 80,
  },

  imageDistante: {
    width: 200,
    height: 200,
    borderRadius: 100, // Rond : borderRadius = moitié de width/height
  },

  imageCover: {
    width: "100%", // Pourcentages possibles pour width/height
    height: 150,
    borderRadius: 12,
  },

  legende: {
    fontSize: 12,
    color: "#999",
    fontStyle: "italic",
  },
});
