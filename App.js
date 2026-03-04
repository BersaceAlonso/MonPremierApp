import { View, Text, ScrollView, StyleSheet } from 'react-native';

// Données fictives pour remplir l'écran
const articles = [
  { id: 1, titre: 'React Native en 2025', temps: '5 min' },
  { id: 2, titre: 'Expo SDK 54 : les nouveautés', temps: '3 min' },
  { id: 3, titre: 'Flexbox sur mobile', temps: '8 min' },
  { id: 4, titre: 'Navigation avec Expo Router', temps: '10 min' },
  { id: 5, titre: 'Animations avec Reanimated', temps: '12 min' },
  { id: 6, titre: 'Publier sur l\'App Store', temps: '15 min' },
  { id: 7, titre: 'Tests avec Jest', temps: '7 min' },
  { id: 8, titre: 'Performance et optimisation', temps: '9 min' },
  { id: 9, titre: 'Test du ScrollView n°1', temps: '1 min' },
  { id: 10, titre: 'Test du ScrollView n°2', temps: '1 min' },
  { id: 11, titre: 'Test du ScrollView n°3', temps: '1 min' },
];

export default function App() {
  return (
    // La View externe doit avoir flex: 1 pour que ScrollView fonctionne
    <View style={styles.container}>
      <Text style={styles.titre}>Mes articles</Text>

      {/* ScrollView : tout ce qui est à l'intérieur devient scrollable */}
      <ScrollView
        showsVerticalScrollIndicator={false}  // Cache la barre de défilement
        contentContainerStyle={styles.scrollContenu}
        // contentContainerStyle s'applique au contenu intérieur
        // (pas à ScrollView lui-même)
      >
        {/* .map() */}
        {articles.map((article) => (
          // key : obligatoire pour chaque élément d'une liste React
          <View key={article.id} style={styles.carte}>
            <View style={styles.carteContenu}>
              <Text style={styles.carteTitre}>{article.titre}</Text>
              <Text style={styles.carteTemps}>⏱ {article.temps} de lecture</Text>
            </View>
            <Text style={styles.fleche}>›</Text>
          </View>
        ))}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,               // Obligatoire pour que ScrollView prenne la bonne taille
    backgroundColor: '#f5f5f5',
    paddingTop: 60,        // Espace pour ne pas être sous la barre de statut
  },

  titre: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#1a1a2e',
    paddingHorizontal: 20,
    marginBottom: 16,
  },

  scrollContenu: {
    paddingHorizontal: 20,
    paddingBottom: 20,     // Espace en bas pour que le dernier élément soit visible
    gap: 12,
  },

  carte: {
    backgroundColor: '#fff',
    padding: 16,
    borderRadius: 12,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.08,
    shadowRadius: 3,
    elevation: 2,
  },

  carteContenu: {
    flex: 1,               // Prend tout l'espace disponible (laisse la place à la flèche)
  },

  carteTitre: {
    fontSize: 16,
    fontWeight: '600',
    color: '#1a1a2e',
    marginBottom: 4,
  },

  carteTemps: {
    fontSize: 13,
    color: '#999',
  },

  fleche: {
    fontSize: 24,
    color: '#ccc',
    marginLeft: 8,
  },
});