import React from "react";

const MovieCard = ({
  movie: {
    id,
    title,
    vote_average,
    poster_path,
    release_date,
    original_language,
  },
}) => {
  return (
    <div className="movie-card" key={id}>
      <div className="img mb-4 hover:scale-105 cursor-pointer">
        <img
          src={
            poster_path
              ? `https://image.tmdb.org/t/p/w500/${poster_path}`
              : "/No-Poster.png"
          }
          alt={title}
        />
      </div>
      <div className="flex flex-col justify-start">
        <h1 className="text-[20px]/[1]  text-left w-full cursor-pointer hover:text-[#AB8BFF]">{title}</h1>
        <div className="content">
          <div className="rating">
            <img src="Rating.svg" alt="star icon" />
            <p>{vote_average ? vote_average.toFixed(1) : "N/A"}</p>
          </div>
          <span>.</span>
          <p className="lang">{original_language}</p>

          <span>.</span>
          <p className="year">
            {release_date ? release_date.split("-")[0] : "N/A"}
          </p>
        </div>
      </div>
    </div>
  );
};

export default MovieCard;
