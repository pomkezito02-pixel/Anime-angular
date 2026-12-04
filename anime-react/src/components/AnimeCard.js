export default function AnimeCard({ anime, onSelect }) {
  return (
    <article className="card" onClick={() => onSelect(anime)}>
      <img src={anime.images.jpg.image_url} alt={anime.title} />
      <div className="card-info">
        <h3>{anime.title}</h3>
        <p>⭐ {anime.score ?? 'N/A'} · {anime.episodes ?? '?'} eps</p>
      </div>
    </article>
  );
}
