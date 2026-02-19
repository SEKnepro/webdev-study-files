import {Link, useParams} from "react-router-dom";
import {PLAYLISTS} from "../../data";
import './PlaylistsInfoPage.css'

export const PlaylistsInfoPage = () => {
	const { playlistId } = useParams();
	const playlist = PLAYLISTS.find(p => String(p.id) === playlistId);
  
	if (!playlist) {
	  return (
		<>
		  <h2>PlaylistsInfoPage</h2>
		  <p data-testid="empty-playlist-message">список пуст</p>
		</>
	  );
	}
  
	return (
	  <>
		<h2>PlaylistsInfoPage</h2>
		<h3 data-testid="playlist-genre">
		  Жанр: <Link to={`/playlists?genre=${playlist.genre.toLowerCase()}`}>{playlist.genre}</Link>
		</h3>
		<h3 data-testid="playlist-name">Название: {playlist.name}</h3>
		<ul className="songs__list" data-testid="songs-list">
		  {playlist.songs.map((song) => (
			<li className="songs__item" key={song} data-testid="song-item">
			  - {song}
			</li>
		  ))}
		</ul>
	  </>
	);
  };