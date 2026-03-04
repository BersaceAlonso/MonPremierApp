// App.js — Mini-app "Mes Films Favoris"
// Utilise les 6 composants : View, Text, Image, TouchableOpacity, ScrollView, FlatList

import { useState } from "react";
import {
  View,
  Text,
  Image,
  TouchableOpacity,
  FlatList,
  StyleSheet,
  Alert,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

const films = [
  {
    id: "1",
    titre: "Inception",
    annee: "2010",
    note: 9,
    poster: "https://picsum.photos/seed/inception/80/120",
    genre: "Sci-Fi",
  },
  {
    id: "2",
    titre: "Interstellar",
    annee: "2014",
    note: 9,
    poster: "https://picsum.photos/seed/interstellar/80/120",
    genre: "Sci-Fi",
  },
  {
    id: "3",
    titre: "The Dark Knight",
    annee: "2008",
    note: 10,
    poster: "https://picsum.photos/seed/batman/80/120",
    genre: "Action",
  },
  {
    id: "4",
    titre: "Parasite",
    annee: "2019",
    note: 8,
    poster: "https://picsum.photos/seed/parasite/80/120",
    genre: "Drame",
  },
  {
    id: "5",
    titre: "Dune",
    annee: "2021",
    note: 8,
    poster: "https://picsum.photos/seed/dune/80/120",
    genre: "Sci-Fi",
  },
];

const genres = ["Tous", "Sci-Fi", "Action", "Drame"];

// Composant carte film
function CarteFilm({ film, estFavori, onToggleFavori }) {
  return (
    <View style={styles.carte}>
      {/* Image */}
      <Image
        source={{ uri: film.poster }}
        style={styles.poster}
        resizeMode="cover"
      />

      {/* Infos */}
      <View style={styles.carteInfo}>
        <Text style={styles.filmTitre}>{film.titre}</Text>
        <Text style={styles.filmMeta}>
          {film.annee} · {film.genre}
        </Text>
        <Text style={styles.filmNote}>
          {"⭐".repeat(Math.floor(film.note / 2))}
        </Text>
      </View>

      {/* Bouton favori */}
      <TouchableOpacity
        onPress={() => onToggleFavori(film.id)}
        style={styles.boutonFavori}
      >
        <Text style={styles.iconeFavori}>{estFavori ? "❤️" : "🤍"}</Text>
      </TouchableOpacity>
    </View>
  );
}

// Composant principal
export default function App() {
  const [genreActif, setGenreActif] = useState("Tous");
  const [favoris, setFavoris] = useState([]);

  // Filtre les films selon le genre sélectionné
  const filmsFiltres =
    genreActif === "Tous" ? films : films.filter((f) => f.genre === genreActif);

  // Ajoute ou retire un film des favoris
  const toggleFavori = (id) => {
    setFavoris((prev) =>
      prev.includes(id) ? prev.filter((fid) => fid !== id) : [...prev, id],
    );
  };

  return (
    // SafeAreaView : remplace View pour le conteneur principal
    // Ça évite que le contenu passe sous la barre de statut ou l'encoche
    <SafeAreaView style={styles.container}>
      {/* En-tête */}
      <View style={styles.header}>
        <Text style={styles.headerTitre}>🎬 Mes Films</Text>
        <TouchableOpacity
          onPress={() =>
            Alert.alert("Favoris", `${favoris.length} film(s) en favori`)
          }
        >
          <Text style={styles.headerFavoris}>❤️ {favoris.length}</Text>
        </TouchableOpacity>
      </View>

      {/* Filtres par genre — ScrollView horizontal */}
      <View style={styles.filtresContainer}>
        {genres.map((genre) => (
          <TouchableOpacity
            key={genre}
            style={[
              styles.filtreBouton,
              genreActif === genre && styles.filtreBoutonActif,
              // && : applique le style seulement si la condition est vraie
            ]}
            onPress={() => setGenreActif(genre)}
          >
            <Text
              style={[
                styles.filtreTexte,
                genreActif === genre && styles.filtreTexteActif,
              ]}
            >
              {genre}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      {/* Liste des films */}
      <FlatList
        data={filmsFiltres}
        renderItem={({ item }) => (
          <CarteFilm
            film={item}
            estFavori={favoris.includes(item.id)}
            onToggleFavori={toggleFavori}
          />
        )}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.liste}
        ItemSeparatorComponent={() => <View style={{ height: 12 }} />}
        ListEmptyComponent={() => (
          <Text style={styles.vide}>Aucun film dans ce genre.</Text>
        )}
        showsVerticalScrollIndicator={false}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#0f0f1a",
  },

  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: 20,
    paddingVertical: 16,
    paddingTop: 60,
  },

  headerTitre: {
    fontSize: 24,
    fontWeight: "bold",
    color: "#fff",
  },

  headerFavoris: {
    fontSize: 18,
    color: "#e94560",
  },

  filtresContainer: {
    flexDirection: "row",
    paddingHorizontal: 20,
    gap: 8,
    marginBottom: 16,
  },

  filtreBouton: {
    paddingVertical: 6,
    paddingHorizontal: 14,
    borderRadius: 20,
    backgroundColor: "#1e1e2e",
  },

  filtreBoutonActif: {
    backgroundColor: "#e94560",
  },

  filtreTexte: {
    color: "#888",
    fontSize: 14,
  },

  filtreTexteActif: {
    color: "#fff",
    fontWeight: "bold",
  },

  liste: {
    paddingHorizontal: 20,
    paddingBottom: 20,
  },

  carte: {
    backgroundColor: "#1e1e2e",
    borderRadius: 12,
    padding: 12,
    flexDirection: "row",
    alignItems: "center",
  },

  poster: {
    width: 60,
    height: 90,
    borderRadius: 8,
  },

  carteInfo: {
    flex: 1,
    marginLeft: 12,
    gap: 4,
  },

  filmTitre: {
    fontSize: 16,
    fontWeight: "bold",
    color: "#fff",
  },

  filmMeta: {
    fontSize: 13,
    color: "#888",
  },

  filmNote: {
    fontSize: 14,
  },

  boutonFavori: {
    padding: 8,
  },

  iconeFavori: {
    fontSize: 22,
  },

  vide: {
    textAlign: "center",
    color: "#888",
    marginTop: 40,
    fontSize: 16,
  },
});
