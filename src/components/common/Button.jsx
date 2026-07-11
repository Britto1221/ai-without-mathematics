import React from 'react';
import { Link } from 'react-router-dom';

export function Button({ children, className = '', variant = 'primary', as = 'button', to, ...props }) {
  const classes = `button button-${variant} ${className}`.trim();
  if (to) return <Link className={classes} to={to} {...props}>{children}</Link>;
  const Component = as;
  return <Component className={classes} {...props}>{children}</Component>;
}
