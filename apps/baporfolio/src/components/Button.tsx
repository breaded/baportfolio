import { ReactNode } from 'react';

interface ButtonProps {
  children: ReactNode;
}

// A primary CTA button component
export function Button({ children }: ButtonProps) {
  return (
    <button
      type="button"
      className="
      px-6 
      py-2 
      rounded-md 
      font-bold 
      bg-main-amber 
      text-slate-900 
      hover:bg-main-amber/90 
      focus:outline-none 
      focus:ring-2 
      focus:ring-main-amber 
      focus:ring-offset-2 
      focus:ring-offset-ivory
      transition-colors
    "
    >
      {children}
    </button>
  );
}
