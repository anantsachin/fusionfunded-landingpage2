import React from 'react';

const NewBadge: React.FC = () => {
  return (
    <div 
      className="inline-flex items-center justify-center border border-gray-600/50 rounded-full overflow-hidden relative cursor-pointer backdrop-blur-sm"
      style={{
        alignContent: 'center',
        alignItems: 'center',
        display: 'flex',
        flexDirection: 'row',
        flexWrap: 'nowrap',
        gap: '5px',
        height: 'min-content',
        justifyContent: 'center',
        overflow: 'hidden',
        padding: '2px 10px 2px 2px',
        position: 'relative',
        width: 'min-content',
        willChange: 'transform',
        backgroundColor: '#0D0D0DCC'
      }}
    >
      <span className="bg-[#814ac8] text-white py-1 px-2 rounded-full font-semibold text-xs uppercase tracking-wide">
        New
      </span>
      <span className="text-white/90 px-3 text-sm font-medium whitespace-nowrap">
        Automated Lead Generation
      </span>
    </div>
  );
};

export default NewBadge;
