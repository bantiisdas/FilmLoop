import { Link } from "expo-router";
import React from "react";
import { Text, TouchableOpacity } from "react-native";

const MovieCard = ({
  id,
  original_language,
  original_title,
  overview,
  popularity,
  poster_path,
  release_date,
  title,
  video,
  vote_average,
  vote_count,
}: Movie) => {
  return (
    <Link href={`/movies/${id}`} asChild>
      <TouchableOpacity>
        <Text className="text-white text-sm">{title}</Text>
      </TouchableOpacity>
    </Link>
  );
};

export default MovieCard;
