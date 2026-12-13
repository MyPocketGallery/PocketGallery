
import { useEffect, useState } from 'react';
import {
  ActivityIndicator,
  FlatList,
  Image,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

interface Artwork {
  id: number;
  title: string;
  creators?: { description?: string }[];
  images?: { web?: { url?: string } };
  creation_date?: string;
}

export default function HomeScreen() {
  const [artworks, setArtworks] = useState<Artwork[]>([]);
  const [search, setSearch] = useState('');
  const [favorites, setFavorites] = useState<number[]>([]);
  const [selectedArtwork, setSelectedArtwork] = useState<any>(null);
  const [showFavorites, setShowFavorites] = useState(false);
  const [loading, setLoading] = useState(true);


  useEffect(() => {
    ch(
     'https://openaccess-api.clevelandart.org/api/artworks/?has_image=1&limit=15'
)
      .then(response => response.json())
      .then(result => setArtworks(result.data || []))
      .catch(error => console.log('Loading error:', error))
      .finally(() => setLoading(false));
  }, []);
fet
  const filteredArtworks = artworks.filter(item =>
  (item.title || '').toLowerCase().includes(search.toLowerCase())
);

  const toggleFavorite = (id: number) => {
    setFavorites(previous =>
      previous.includes(id)
        ? previous.filter(item => item !== id)
        : [...previous, id]
    );
  };
  if (selectedArtwork) {
  return (
    <SafeAreaView style={styles.container}>
      <TouchableOpacity onPress={() => setSelectedArtwork(null)}>
        <Text style={styles.artTitle}>← Back to gallery</Text>
      </TouchableOpacity>

      <Image
        source={{ uri: selectedArtwork.images?.web?.url }}
        style={{ width: '100%', height: 350 }}
        resizeMode="contain"
      />

      <Text style={styles.artTitle}>
        {selectedArtwork.title}
      </Text>

      <Text style={styles.artist}>
        Artist: {selectedArtwork.creators?.[0]?.description || 'Unknown artist'}
      </Text>

      <Text style={styles.artist}>
        Date: {selectedArtwork.creation_date || 'Unknown date'}
      </Text>

      <Text style={styles.artist}>
        Department: {selectedArtwork.department || 'Unknown'}
      </Text>
    </SafeAreaView>
  );
}

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.logo}>Pocket Gallery</Text>
        <Text style={styles.subtitle}>Art is closer than you think.</Text>
      </View>

      <TextInput
        style={styles.search}
        placeholder="Search artworks..."
        value={search}
        onChangeText={setSearch}
      />

      <Text style={styles.heading}>Explore Artworks</Text>
      <TouchableOpacity
  onPress={() => setShowFavorites(!showFavorites)}
  style={styles.favoriteButton}
>
  <Text style={styles.artTitle}>
    {showFavorites ? '← Explore All Artworks' : '♥ View Favourites'}
  </Text>
</TouchableOpacity>

      {loading ? (
        <ActivityIndicator size="large" color="#8B5E3C" />
      ) : (
        <FlatList
          data={
           showFavorites
          ? filteredArtworks.filter((item) => favorites.includes(item.id))
           : filteredArtworks
            }
          numColumns={2}
          keyExtractor={item => item.id.toString()}
          contentContainerStyle={styles.list}
          renderItem={({ item }) => (
            <TouchableOpacity
              style={styles.card}
              onPress={() => setSelectedArtwork(item)}
                activeOpacity={0.8}
                 >
              <Image
                source={{ uri: item.images?.web?.url }}
                style={styles.artwork}
                resizeMode="cover"
              />

              <Text style={styles.artTitle} numberOfLines={2}>
                {item.title}
              </Text>

              <Text style={styles.artist} numberOfLines={1}>
                {item.creators?.[0]?.description || 'Unknown artist'}
              </Text>

              <TouchableOpacity
                style={styles.favoriteButton}
                onPress={() => toggleFavorite(item.id)}
                accessibilityLabel={
                  favorites.includes(item.id)
                    ? 'Remove from favourites'
                    : 'Add to favourites'
                }
              >
                <Text style={styles.favoriteText}>
                  {favorites.includes(item.id) ? '♥ Saved' : '♡ Favourite'}
                </Text>
              </TouchableOpacity>
            </TouchableOpacity>
          )}
          ListEmptyComponent={
            <Text style={styles.message}>No artworks found.</Text>
          }
        />
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F7F3ED',
    paddingHorizontal: 16,
  },
  header: {
    marginTop: 15,
    marginBottom: 20,
  },
  logo: {
    fontSize: 30,
    fontWeight: 'bold',
    color: '#493527',
  },
  subtitle: {
    fontSize: 15,
    color: '#806C5B',
    marginTop: 5,
  },
  search: {
    backgroundColor: '#FFFFFF',
    padding: 15,
    borderRadius: 12,
    fontSize: 16,
    marginBottom: 22,
  },
  heading: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#493527',
    marginBottom: 15,
  },
  list: {
    paddingBottom: 30,
  },
  card: {
    flex: 1,
    margin: 6,
    padding: 9,
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
  },
  artwork: {
    width: '100%',
    height: 160,
    borderRadius: 8,
    backgroundColor: '#E5DDD2',
  },
  artTitle: {
  fontSize: 20,
  fontWeight: 'bold',
  color: '#493527',
  marginTop: 10,
  },
  artist: {
  fontSize: 16,
  color: '#806C5B',
  marginTop: 6,
  },
  favoriteButton: {
    marginTop: 10,
    padding: 8,
    backgroundColor: '#F1E7DC',
    borderRadius: 8,
    alignItems: 'center',
  },
  favoriteText: {
    color: '#70452F',
    fontWeight: '600',
  },
  message: {
    textAlign: 'center',
    marginTop: 30,
    color: '#806C5B',
  },
});
