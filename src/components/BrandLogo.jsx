import React from 'react';

const BrandLogo = ({ subtitle = true, textClass = "text-2xl md:text-3xl" }) => {
  return (
    <div className="brand-logo-wrapper text-center">
      <h1 className={`brand-logo-text uppercase ${textClass}`}>
        AURÉLLISE
      </h1>
      {subtitle && (
        <span className="hidden md:block text-[8px] uppercase brand-subtitle-luxury mt-1 font-sans font-light">
          High Jewelry
        </span>
      )}
    </div>
  );
};

export default BrandLogo;
