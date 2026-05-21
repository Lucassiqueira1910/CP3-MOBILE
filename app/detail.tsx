import { useLocalSearchParams, useRouter } from "expo-router/build/hooks";
import { useEffect, useState } from "react";
import { Image, Text, TouchableOpacity } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

type Pokemon = {
  height: number;
  weight: number;
  sprites: {
    front_default: string;
  };
  stats: { base_stat: number; stat: { name: string } }[];
};

type Error = {
  message: string;
};

const Detail = () => {
  const router = useRouter();
  const { pokemonName } = useLocalSearchParams();

  const [isLoading, setIsLoading] = useState(true);
  const [pokemon, setPokemon] = useState<Pokemon | null>(null);
  const [error, setError] = useState<Error | null>(null);

  useEffect(() => {
    fetch(`https://pokeapi.co/api/v2/pokemon/${pokemonName}`)
      .then((response) => response.json())
      .then((data) => setPokemon(data))
      .catch((error) => setError(error))
      .finally(() => setIsLoading(false));
  });

  if (isLoading) {
    return (
      <SafeAreaView>
        <Text>Carregando...</Text>
      </SafeAreaView>
    );
  }

  if (error) {
    return (
      <SafeAreaView>
        <Text>{error.message}</Text>
      </SafeAreaView>
    );
  }

  if (!pokemon) {
    return (
      <SafeAreaView>
        <Text>Houve um erro ao carregar os detalhes deste pokemon.</Text>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView
      style={{ flex: 1, alignItems: "center", gap: 12, padding: 20 }}
    >
      <Text>{pokemonName}</Text>
      <Image
        source={{ uri: pokemon.sprites.front_default }}
        style={{ height: 200, width: 200 }}
      />
      <Text>Altura: {pokemon.height}</Text>
      <Text>Peso: {pokemon.weight}</Text>
      {pokemon.stats.map((item, i) => (
        <Text key={i}>
          {item.stat.name}: {item.base_stat}
        </Text>
      ))}
      <TouchableOpacity onPress={() => router.back()}>
        <Text style={{ color: "#1a73e8" }}>Retornar</Text>
      </TouchableOpacity>
    </SafeAreaView>
  );
};

export default Detail;
