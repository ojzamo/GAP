import { Button } from '../atoms';
import './Header.css';

interface HeaderProps {
  onAddUser: () => void;
  onRefresh: () => void;
  loading?: boolean;
  showFormLabel?: string;
}

export const Header = ({ onAddUser, onRefresh, loading = false, showFormLabel = 'Add New User' }: HeaderProps) => {
  return (
    <div className="header">
      <h2>User Management</h2>
      <div className="header-actions">
        <Button
          variant="primary"
          onClick={onAddUser}
          disabled={loading}
        >
          {showFormLabel}
        </Button>
        <Button
          variant="refresh"
          onClick={onRefresh}
          disabled={loading}
          title="Retrieve all users"
        >
          🔄 Refresh All Users
        </Button>
      </div>
    </div>
  );
};
