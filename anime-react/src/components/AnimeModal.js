export default function AnimeModal({ anime, onClose }) {
  if (!anime) return null;

  return (
    <div className="overlay" onClick={onClose}>
      <div className="modal" onClick={(e) => e.stopPropagation()}>
        <button className="close" onClick={onClose}>✕</button>
        <img src={anime.images.jpg.image_url} alt={anime.title} />
        <div className="modal-info">
          <h2>{anime.title}</h2>
          <p className="meta">⭐ {anime.score ?? 'N/A'} · {anime.episodes ?? '?'} episodios</p>
          <p>{anime.synopsis ?? 'Sin sinopsis disponible.'}</p>
        </div>
      </div>
    </div>
  );
}
