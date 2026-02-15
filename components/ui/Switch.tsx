'use client';
import React, { useState } from 'react';

interface SwitchProps {
  checked?: boolean;
  onChange?: (checked: boolean) => void;
  disabled?: boolean;
  size?: 'sm' | 'md' | 'lg';
  className?: string;
  label?: string;
  id?: string;
}

const Switch: React.FC<SwitchProps> = ({
  checked: controlledChecked,
  onChange,
  disabled = false,
  size = 'md',
  className = '',
  label,
  id
}) => {
  const [internalChecked, setInternalChecked] = useState(false);
  
  const isControlled = controlledChecked !== undefined;
  const checked = isControlled ? controlledChecked : internalChecked;

  const handleToggle = () => {
    if (disabled) return;
    
    const newChecked = !checked;
    
    if (!isControlled) {
      setInternalChecked(newChecked);
    }
    
    onChange?.(newChecked);
  };

  const sizes = {
    sm: {
      track: 'w-8 h-4',
      thumb: 'w-3 h-3',
      translate: 'translate-x-4'
    },
    md: {
      track: 'w-11 h-6',
      thumb: 'w-5 h-5',
      translate: 'translate-x-5'
    },
    lg: {
      track: 'w-14 h-7',
      thumb: 'w-6 h-6',
      translate: 'translate-x-7'
    }
  };

  const sizeConfig = sizes[size];

  return (
    <div className={`inline-flex items-center gap-3 ${className}`}>
      <button
        type="button"
        role="switch"
        aria-checked={checked}
        aria-disabled={disabled}
        aria-labelledby={label ? `${id}-label` : undefined}
        onClick={handleToggle}
        disabled={disabled}
        className={`
          ${sizeConfig.track}
          relative
          inline-flex
          items-center
          rounded-full
          transition-colors
          duration-200
          ease-in-out
          focus:outline-none
          focus:ring-2
          focus:ring-[#814ac8]
          focus:ring-opacity-50
          ${checked 
            ? 'bg-[#814ac8] hover:bg-[#9d5dd4]' 
            : 'bg-[#ffffff19] hover:bg-[#ffffff0c]'
          }
          ${disabled 
            ? 'opacity-50 cursor-not-allowed' :'cursor-pointer'
          }
        `.trim().replace(/\s+/g, ' ')}
      >
        <span
          className={`
            ${sizeConfig.thumb}
            inline-block
            rounded-full
            bg-white
            shadow-lg
            transform
            transition-transform
            duration-200
            ease-in-out
            ${checked ? sizeConfig.translate : 'translate-x-0.5'}
          `.trim().replace(/\s+/g, ' ')}
        />
      </button>
      
      {label && (
        <label
          id={`${id}-label`}
          className="text-sm font-medium text-white cursor-pointer select-none"
          onClick={handleToggle}
        >
          {label}
        </label>
      )}
    </div>
  );
};

export default Switch;
