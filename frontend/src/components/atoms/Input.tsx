import { InputHTMLAttributes } from 'react';
import './Input.css';

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
}

export const Input = ({ label, error, className = '', ...props }: InputProps) => {
  return (
    <div className={`input-wrapper ${className}`}>
      {label && <label htmlFor={props.id}>{label}</label>}
      <input className="input" {...props} />
      {error && <span className="input-error">{error}</span>}
    </div>
  );
};
