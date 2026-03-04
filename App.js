import { View, Text, TouchableOpacity, StyleSheet, Alert } from 'react-native';
import { useState } from 'react';

export default function App() {
  // useState
  const [compteur, setCompteur] = useState(0);
  const [couleur, setCouleur] = useState('#e94560');

  return (
    <View style={styles.container}>

      {/* Bouton simple : onPress = équivalent de onClick en React web */}
      <TouchableOpacity
        style={styles.bouton}
        onPress={() => Alert.alert('Bonjour !', 'Tu as appuyé sur le bouton.')}
        // Alert.alert(titre, message) : affiche une popup native
      >
        <Text style={styles.boutonTexte}>Appuie ici</Text>
      </TouchableOpacity>

      {/* Bouton avec état : compteur */}
      <TouchableOpacity
        style={styles.bouton}
        onPress={() => setCompteur(compteur + 1)}
      >
        <Text style={styles.boutonTexte}>Compteur : {compteur}</Text>
      </TouchableOpacity>

      {/* activeOpacity : contrôle l'opacité au toucher (0 = invisible, 1 = aucun effet) */}
      <TouchableOpacity
        style={[styles.bouton, { backgroundColor: couleur }]}
        // [] permet de combiner plusieurs styles
        activeOpacity={0.6}   // Par défaut : 0.2
        onPress={() => setCouleur(couleur === '#e94560' ? '#1a7fe9' : '#e94560')}
      >
        <Text style={styles.boutonTexte}>Changer couleur</Text>
      </TouchableOpacity>

      {/* TouchableOpacity peut envelopper n'importe quoi, pas juste du texte */}
      <TouchableOpacity
        onPress={() => Alert.alert('Image cliquée !')}
      >
        <View style={styles.carte}>
          <Text style={styles.carteTexte}>🎯</Text>
          <Text>Carte cliquable</Text>
        </View>
      </TouchableOpacity>

      {/* Bouton désactivé */}
      <TouchableOpacity
        style={[styles.bouton, styles.boutonDesactive]}
        disabled={true}      // Ne réagit plus aux touches
        onPress={() => Alert.alert('Ne se déclenche pas')}
      >
        <Text style={styles.boutonTexte}>Désactivé</Text>
      </TouchableOpacity>

    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    justifyContent: 'center',
    alignItems: 'center',
    gap: 12,
  },

  bouton: {
    backgroundColor: '#e94560',
    paddingVertical: 12,     // padding uniquement vertical
    paddingHorizontal: 24,   // padding uniquement horizontal
    borderRadius: 8,
    width: '80%',
    alignItems: 'center',    // Centre le texte dans le bouton
  },

  boutonTexte: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },

  boutonDesactive: {
    backgroundColor: '#ccc',  // Surcharge backgroundColor du style bouton
  },

  carte: {
    backgroundColor: '#fff',
    padding: 20,
    borderRadius: 12,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },

  carteTexte: {
    fontSize: 32,
    marginBottom: 8,
  },
});