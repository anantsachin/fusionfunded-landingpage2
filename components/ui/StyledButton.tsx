import React from 'react';

interface StyledButtonProps {
  children: React.ReactNode;
  className?: string;
  onClick?: () => void;
}

const StyledButton: React.FC<StyledButtonProps> = ({ 
  children, 
  className = '',
  onClick 
}) => {
  return (
    <div
      className={`inline-flex items-center justify-center text-white font-normal transition-all duration-200 opacity-100 cursor-pointer ${className}`}
      style={{
        width: 'auto',
        height: '36px',
        padding: '9px 13px',
        borderStyle: 'solid',
        borderTopWidth: '1px',
        borderRightWidth: '1px',
        borderBottomWidth: '1px',
        borderLeftWidth: '1px',
        borderColor: 'rgba(255, 255, 255, 0.1)',
        backgroundColor: 'rgba(13, 13, 13, 0.8)',
        borderRadius: '6px',
        boxShadow: 'rgba(0, 0, 0, 0.15) 0px 0.706592px 0.706592px -0.625px, rgba(0, 0, 0, 0.145) 0px 1.80656px 1.80656px -1.25px, rgba(0, 0, 0, 0.137) 0px 3.62176px 3.62176px -1.875px, rgba(0, 0, 0, 0.125) 0px 6.8656px 6.8656px -2.5px, rgba(0, 0, 0, 0.106) 0px 13.6468px 13.6468px -3.125px, rgba(0, 0, 0, 0.05) 0px 30px 30px -3.75px'
      }}
      onClick={onClick}
    >
      <div className="opacity-100">
        <div className="opacity-100">
          <div className="outline-none flex flex-col justify-start flex-shrink-0 opacity-100">
            <p className="text-white text-sm whitespace-nowrap">{children}</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default StyledButton;