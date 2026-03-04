import { View, Text, StyleSheet } from "react-native";

export default function App() {
  // Une variable JavaScript
  const prenom = "Sabère";
  const score = 42;

  return (
    <View style={styles.container}>
      {/* Texte simple */}
      <Text style={styles.titre}>Bonjour !</Text>

      {/* Interpolation de variable : identique à React web */}
      <Text style={styles.normal}>Bienvenue, {prenom} 👋</Text>

      {/* Texte conditionnel : opérateur ternaire */}
      <Text style={styles.normal}>
        {score > 10 ? "🏆 Bon score !" : "💪 Continue !"}
      </Text>

      {/* Text imbriqués : pour styliser une partie du texte */}
      <Text style={styles.normal}>
        Ce mot est {/* {' '} ajoute un espace — nécessaire entre deux Text */}
        <Text style={styles.gras}>en gras</Text> et celui-là est{" "}
        <Text style={styles.rouge}>en rouge</Text>.
      </Text>

      {/* numberOfLines : tronque le texte après N lignes */}
      <Text style={styles.normal} numberOfLines={2}>
        Ce texte très long sera tronqué après deux lignes avec des points de
        suspension à la fin. Lorem ipsum dolor sit amet consectetur.
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    justifyContent: "center",
    gap: 12,
  },

  titre: {
    fontSize: 32, // Taille de police
    fontWeight: "bold", // Graisse : 'normal', 'bold', '100' à '900'
    color: "#1a1a2e",
    textAlign: "center", // 'left', 'center', 'right'
    letterSpacing: 1, // Espacement entre les lettres
  },

  normal: {
    fontSize: 16,
    color: "#333",
    lineHeight: 24, // Hauteur de ligne (comme line-height en CSS)
  },

  gras: {
    fontWeight: "bold",
    color: "#1a1a2e",
  },

  rouge: {
    color: "#e94560",
    fontStyle: "italic", // 'normal' ou 'italic'
  },
});
