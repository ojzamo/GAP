import { ReactNode } from 'react';
import './ErrorMessage.css';

interface ErrorMessageProps {
  children: ReactNode;
}

export const ErrorMessage = ({ children }: ErrorMessageProps) => {
  return (
    <div className="error-message">
      Error: {children}
    </div>
  );
};
