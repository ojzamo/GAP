import { User } from '../../types/user';
import './UserCard.css';

interface UserCardProps {
  user: User;
  isSearchResult?: boolean;
}

export const UserCard = ({ user, isSearchResult = false }: UserCardProps) => {
  return (
    <div className={`user-card ${isSearchResult ? 'searched' : ''}`}>
      <div className="user-info">
        <h4>{user.name} {user.lastName}</h4>
        <p className="user-email">{user.email}</p>
        <p className="user-phone">{user.phoneNumber}</p>
        {isSearchResult && <p className="user-id">ID: {user.id}</p>}
        <p className="user-created">
          Created: {new Date(user.createdAt).toLocaleDateString()}
        </p>
      </div>
    </div>
  );
};
