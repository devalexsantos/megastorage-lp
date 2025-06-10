import React from 'react';

interface ButtonProps {
  label: string;
  href?: string;
  onClick?: () => void;
  disabled?: boolean;
  color?: 'primary' | 'green' | 'white'
  icon?: React.ReactNode;
  target?: string;
  type?: 'button' | 'submit' | 'reset';
}


export function Button({ label, href, onClick, disabled = false, color = 'primary', icon, target, type }: ButtonProps) {
  const baseStyles = "px-5 py-3 rounded transition-colors duration-300 inline-flex items-center gap-2";
  const colorStyles = {
    primary: "bg-primary-900 text-white hover:bg-primary-700",
    green: "bg-green-700 text-white hover:bg-green-600",
    white: "bg-white text-primary-900 hover:bg-gray-100"
  };

  const buttonStyles = `${baseStyles} ${colorStyles[color]} cursor-pointer ${disabled ? "opacity-50 cursor-not-allowed" : ""}`;

  if (href) {
    return (
      <a href={href}
        target={target}
        className={buttonStyles} onClick={onClick}>
        {label}
        {icon && <span className="ml-2">{icon}</span>}
      </a>
    );
  }

  return (
    <button className={buttonStyles} onClick={onClick} disabled={disabled} type={type}>
      {label}
      {icon && <span className="ml-2">{icon}</span>}
    </button>
  );
}
