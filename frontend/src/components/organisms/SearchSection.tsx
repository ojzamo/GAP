import { FormEvent } from 'react';
import { User } from '../../types/user';
import { ErrorMessage } from '../atoms';
import { SearchForm, UserCard } from '../molecules';
import './SearchSection.css';

interface SearchSectionProps {
  searchId: string;
  onSearchIdChange: (value: string) => void;
  onSubmit: (e: FormEvent<HTMLFormElement>) => void;
  onClear: () => void;
  searchedUser: User | null;
  searchError: string | null;
  loading?: boolean;
}

export const SearchSection = ({
  searchId,
  onSearchIdChange,
  onSubmit,
  onClear,
  searchedUser,
  searchError,
  loading = false
}: SearchSectionProps) => {
  return (
    <div className="search-section">
      <h3>Search User by ID</h3>
      <SearchForm
        searchId={searchId}
        onSearchIdChange={onSearchIdChange}
        onSubmit={onSubmit}
        onClear={onClear}
        loading={loading}
        showClear={!!searchedUser || !!searchError}
      />

      {searchError && (
        <ErrorMessage>{searchError}</ErrorMessage>
      )}

      {searchedUser && (
        <div className="search-result">
          <h4>Search Result:</h4>
          <UserCard
            user={searchedUser}
            isSearchResult={true}
          />
        </div>
      )}
    </div>
  );
};
