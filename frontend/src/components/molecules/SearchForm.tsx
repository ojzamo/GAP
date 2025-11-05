import { FormEvent, ChangeEvent } from 'react';
import { Button } from '../atoms';
import './SearchForm.css';

interface SearchFormProps {
  searchId: string;
  onSearchIdChange: (value: string) => void;
  onSubmit: (e: FormEvent<HTMLFormElement>) => void;
  onClear: () => void;
  loading?: boolean;
  showClear?: boolean;
}

export const SearchForm = ({
  searchId,
  onSearchIdChange,
  onSubmit,
  onClear,
  loading = false,
  showClear = false
}: SearchFormProps) => {
  const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
    onSearchIdChange(e.target.value);
  };

  return (
    <form onSubmit={onSubmit} className="search-form">
      <div className="search-input-group">
        <input
          type="number"
          value={searchId}
          onChange={handleChange}
          placeholder="Enter user ID (e.g., 1)"
          className="search-input"
          min="1"
        />
        <Button
          type="submit"
          variant="search"
          disabled={loading}
        >
          🔍 Search
        </Button>
        {showClear && (
          <Button
            type="button"
            variant="secondary"
            onClick={onClear}
            disabled={loading}
          >
            Clear
          </Button>
        )}
      </div>
    </form>
  );
};
