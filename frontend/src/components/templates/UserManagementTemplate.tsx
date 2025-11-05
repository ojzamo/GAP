import { ReactNode } from 'react';
import { ErrorMessage } from '../atoms';
import './UserManagementTemplate.css';

interface UserManagementTemplateProps {
  header: ReactNode;
  error?: string | null;
  searchSection: ReactNode;
  userForm?: ReactNode;
  userList: ReactNode;
}

export const UserManagementTemplate = ({
  header,
  error,
  searchSection,
  userForm,
  userList
}: UserManagementTemplateProps) => {
  return (
    <div className="user-management">
      {header}

      {error && (
        <ErrorMessage>{error}</ErrorMessage>
      )}

      {searchSection}

      {userForm}

      {userList}
    </div>
  );
};
