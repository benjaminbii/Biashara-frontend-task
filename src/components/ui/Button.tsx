import type { ButtonHTMLAttributes } from 'react';
import { cn } from '../../utils/cn';

type ButtonVariant = 'primary' | 'outline';
type ButtonSize = 'sm' | 'md';

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  fullWidth?: boolean;
}

/*
  The actual styles are the .btn-* classes in index.css. These maps only choose
  which class a prop value means. Keyed by the prop union, so adding a variant
  without mapping it is a compile error.
*/
const variantClasses: Record<ButtonVariant, string> = {
  primary: 'btn-primary',
  outline: 'btn-outline',
};

const sizeClasses: Record<ButtonSize, string> = {
  sm: 'btn-sm',
  md: 'btn-md',
};

/**
 * Every call-to-action in the design is a button (there are no real
 * destinations yet), so this renders a real <button>: keyboard activation
 * (Enter/Space) and the right role for assistive tech come for free.
 */
export function Button({
  variant = 'primary',
  size = 'md',
  fullWidth = false,
  // Default to type="button": without it a <button> inside a <form> would
  // submit the form by accident.
  type = 'button',
  className,
  ...rest
}: ButtonProps) {
  return (
    <button
      type={type}
      className={cn(
        'btn',
        sizeClasses[size],
        variantClasses[variant],
        fullWidth && 'w-full',
        className,
      )}
      {...rest}
    />
  );
}
