
import React from 'react';

interface CraftistryLogoProps {
  className?: string;
  size?: 'sm' | 'md' | 'lg';
}

export function CraftistryLogo({ className = '', size = 'md' }: CraftistryLogoProps) {
  const sizeClasses = {
    sm: 'w-8 h-8',
    md: 'w-12 h-12',
    lg: 'w-16 h-16'
  };

  return (
    <div className={`${sizeClasses[size]} ${className}`}>
      <img
        src="/craftistry-logo.png"
        alt="Craftistry Logo"
        className="w-full h-full object-cover rounded-full"
        onError={(e) => {
          // Fallback to a simple text logo if PNG is not found
          const target = e.target as HTMLImageElement;
          target.style.display = 'none';
          const parent = target.parentElement;
          if (parent) {
            parent.innerHTML = '<div class="w-full h-full bg-orange-500 rounded-full flex items-center justify-center text-white font-bold text-xs">C</div>';
          }
        }}
      />
    </div>
  );
}
