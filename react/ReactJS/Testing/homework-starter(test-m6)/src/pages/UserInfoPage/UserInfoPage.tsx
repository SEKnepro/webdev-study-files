import { useParams, Link } from "react-router-dom";
import { USERS } from "../../data";
import "./UserInfoPage.css";

export function UserInfoPage() {
	const { userId } = useParams();
	const user = USERS.find(u => String(u.id) === userId);
  
	if (!user) {
	  return (
		<div className="userInfoPage" data-testid="user-info-container">
		  <h2>UserInfoPage</h2>
		  <div className="users">
			<p data-testid="default-text">пользователя таким userId нет</p>
		  </div>
		</div>
	  );
	}
  
	return (
	  <div className="userInfoPage" data-testid="user-info-container">
		<h2>UserInfoPage</h2>
		<div className="users">
		  <p data-testid="user-jobtitle">{user.jobTitle}</p>
		  <p data-testid="user-email">{user.email}</p>
		  <img src={user.avatar} alt="" width={200} height={200} />
		  <p data-testid="user-fullname">{user.fullName}</p>
		  <p data-testid="user-bio">{user.bio}</p>
		  {user.playlist && (
			<Link 
			  to={`/playlists/${user.playlist.id}`}
			  data-testid="user-playlist-link"
			>
			  {user.playlist.name}
			</Link>
		  )}
		</div>
	  </div>
	);
  }
