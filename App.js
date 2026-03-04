import { View, Text, StyleSheet } from "react-native";

export default function App() {
  return (
    // View principale : prend tout l'écran (flex: 1)
    <View style={styles.container}>
      {/* View enfant : une "boîte" à l'intérieur */}
      <View style={styles.boite}>
        <Text>Je suis dans une boîte</Text>
      </View>

      {/* Deux boîtes côte à côte */}
      <View style={styles.rangee}>
        <View style={styles.boiteRouge} />
        <View style={styles.boiteBleu} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1, // Prend tout l'espace disponible
    backgroundColor: "#f5f5f5",
    padding: 20, // Espace intérieur sur tous les côtés
    justifyContent: "center", // Centre les enfants verticalement
    alignItems: "center", // Centre les enfants horizontalement
  },

  boite: {
    backgroundColor: "#ffffff",
    padding: 15,
    marginBottom: 20, // Espace extérieur en bas
    borderRadius: 8, // Coins arrondis
    // En React Native, les ombres se font comme ça :
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3, // Ombre sur Android (elevation remplace shadow)
  },

  rangee: {
    flexDirection: "row", // Aligne les enfants horizontalement (par défaut c'est 'column')
    gap: 10, // Espace entre les enfants
  },

  boiteRouge: {
    width: 80,
    height: 80,
    backgroundColor: "#e94560",
    borderRadius: 8,
  },

  boiteBleu: {
    width: 80,
    height: 80,
    backgroundColor: "#1a7fe9",
    borderRadius: 8,
  },
});
