import { useState, useEffect, FormEvent, ChangeEvent } from 'react';
import { getAllUsers, getUserById, createUser } from '../../api';
import type { User, UserFormData } from '../../types/user';
import { UserManagementTemplate } from '../templates';
import { Header, SearchSection, UserList } from '../organisms';
import { UserForm } from '../molecules';

export const UserManagementPage = () => {
  const [users, setUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const [showForm, setShowForm] = useState<boolean>(false);
  const [searchId, setSearchId] = useState<string>('');
  const [searchedUser, setSearchedUser] = useState<User | null>(null);
  const [searchError, setSearchError] = useState<string | null>(null);
  const [formData, setFormData] = useState<UserFormData>({
    name: '',
    lastName: '',
    email: '',
    phoneNumber: ''
  });

  // Fetch all users
  const fetchUsers = async (): Promise<void> => {
    console.log('🔍 Fetching all users...');
    setLoading(true);
    setError(null);
    setSearchedUser(null);
    try {
      const data = await getAllUsers();
      console.log('✅ Successfully fetched users:', data);
      setUsers(data);
    } catch (err) {
      console.error('❌ Error fetching users:', err);
      setError(err instanceof Error ? err.message : 'An error occurred');
    } finally {
      setLoading(false);
    }
  };

  // Search for user by ID
  const handleSearchById = async (e: FormEvent<HTMLFormElement>): Promise<void> => {
    e.preventDefault();

    if (!searchId || searchId.trim() === '') {
      setSearchError('Please enter a user ID');
      return;
    }

    setLoading(true);
    setSearchError(null);
    setSearchedUser(null);

    try {
      const user = await getUserById(parseInt(searchId));
      setSearchedUser(user);
      setSearchError(null);
    } catch (err) {
      setSearchError(err instanceof Error ? err.message : 'An error occurred');
      setSearchedUser(null);
    } finally {
      setLoading(false);
    }
  };

  // Clear search results
  const clearSearch = (): void => {
    setSearchId('');
    setSearchedUser(null);
    setSearchError(null);
  };

  // Create user
  const handleSubmit = async (e: FormEvent<HTMLFormElement>): Promise<void> => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    try {
      await createUser(formData);
      await fetchUsers();
      resetForm();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An error occurred');
    } finally {
      setLoading(false);
    }
  };

  // Reset form
  const resetForm = (): void => {
    setFormData({
      name: '',
      lastName: '',
      email: '',
      phoneNumber: ''
    });
    setShowForm(false);
  };

  // Handle input change
  const handleInputChange = (e: ChangeEvent<HTMLInputElement>): void => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  // Toggle form visibility
  const toggleForm = (): void => {
    if (showForm) {
      resetForm();
    } else {
      setShowForm(true);
    }
  };

  // Load users on component mount
  useEffect(() => {
    fetchUsers();
  }, []);

  return (
    <UserManagementTemplate
      header={
        <Header
          onAddUser={toggleForm}
          onRefresh={fetchUsers}
          loading={loading}
          showFormLabel={showForm ? 'Cancel' : 'Add New User'}
        />
      }
      error={error}
      searchSection={
        <SearchSection
          searchId={searchId}
          onSearchIdChange={setSearchId}
          onSubmit={handleSearchById}
          onClear={clearSearch}
          searchedUser={searchedUser}
          searchError={searchError}
          loading={loading}
        />
      }
      userForm={
        showForm ? (
          <UserForm
            formData={formData}
            onInputChange={handleInputChange}
            onSubmit={handleSubmit}
            onCancel={resetForm}
            loading={loading}
            isEditing={false}
          />
        ) : undefined
      }
      userList={
        <UserList
          users={users}
          loading={loading}
        />
      }
    />
  );
};
