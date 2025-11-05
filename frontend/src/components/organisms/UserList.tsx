import { User } from '../../types/user';
import { UserCard } from '../molecules';
import './UserList.css';

interface UserListProps {
  users: User[];
  loading?: boolean;
}

export const UserList = ({ users, loading = false }: UserListProps) => {
  return (
    <div className="users-list">
      <h3>Users ({users.length})</h3>

      {loading && <p>Loading users...</p>}

      {!loading && users.length === 0 && (
        <p className="no-users">No users found. Create one to get started!</p>
      )}

      {!loading && users.length > 0 && (
        <div className="users-grid">
          {users.map(user => (
            <UserCard
              key={user.id}
              user={user}
            />
          ))}
        </div>
      )}
    </div>
  );
};
