import { FormEvent, ChangeEvent } from 'react';
import { UserFormData } from '../../types/user';
import { Button, Input } from '../atoms';
import './UserForm.css';

interface UserFormProps {
  formData: UserFormData;
  onInputChange: (e: ChangeEvent<HTMLInputElement>) => void;
  onSubmit: (e: FormEvent<HTMLFormElement>) => void;
  onCancel: () => void;
  loading?: boolean;
  isEditing?: boolean;
}

export const UserForm = ({
  formData,
  onInputChange,
  onSubmit,
  onCancel,
  loading = false,
  isEditing = false
}: UserFormProps) => {
  return (
    <div className="user-form-container">
      <h3>{isEditing ? 'Edit User' : 'Create New User'}</h3>
      <form onSubmit={onSubmit} className="user-form">
        <div className="form-group">
          <Input
            label="First Name *"
            type="text"
            id="name"
            name="name"
            value={formData.name}
            onChange={onInputChange}
            required
            placeholder="Enter first name"
          />
        </div>

        <div className="form-group">
          <Input
            label="Last Name *"
            type="text"
            id="lastName"
            name="lastName"
            value={formData.lastName}
            onChange={onInputChange}
            required
            placeholder="Enter last name"
          />
        </div>

        <div className="form-group">
          <Input
            label="Email *"
            type="email"
            id="email"
            name="email"
            value={formData.email}
            onChange={onInputChange}
            required
            placeholder="user@example.com"
          />
        </div>

        <div className="form-group">
          <Input
            label="Phone Number *"
            type="tel"
            id="phoneNumber"
            name="phoneNumber"
            value={formData.phoneNumber}
            onChange={onInputChange}
            required
            placeholder="+1-555-0101"
          />
        </div>

        <div className="form-actions">
          <Button
            type="submit"
            variant="success"
            disabled={loading}
          >
            {loading ? 'Saving...' : isEditing ? 'Update User' : 'Create User'}
          </Button>
          <Button
            type="button"
            variant="secondary"
            onClick={onCancel}
            disabled={loading}
          >
            Cancel
          </Button>
        </div>
      </form>
    </div>
  );
};
