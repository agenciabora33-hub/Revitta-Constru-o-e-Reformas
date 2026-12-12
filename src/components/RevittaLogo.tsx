import React from 'react';

interface RevittaLogoProps {
  light?: boolean;
  className?: string;
  showSubtitle?: boolean;
}

export const RevittaLogo: React.FC<RevittaLogoProps> = ({
  light = false,
  className = '',
  showSubtitle = true,
}) => {
  const subColor = light ? 'text-stone-300' : 'text-stone-600';

  return (
    <div className={`flex items-center gap-2.5 sm:gap-3 select-none ${className}`}>
      <div className="relative flex items-center justify-center w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-graphite shadow-md shrink-0 overflow-hidden border border-amber-luxury/40 p-0.5">
        <img
          src="/img/logo-revitta-80.webp"
          alt="Monograma Revitta Construção e Reformas"
          width={40}
          height={40}
          className="w-full h-full object-contain"
          loading="eager"
          decoding="async"
        />
      </div>

      <div className="flex flex-col justify-center">
        <img
          src={light ? '/img/logo-white-260.webp' : '/img/logo-dark-260.webp'}
          alt="Revitta"
          width={130}
          height={23}
          className="h-5 sm:h-6 w-auto object-contain"
          loading="eager"
          decoding="async"
        />
        {showSubtitle && (
          <span
            className={`text-[9px] sm:text-[10px] font-semibold tracking-[0.16em] uppercase mt-0.5 ${subColor}`}
          >
            Construção &amp; Reformas
          </span>
        )}
      </div>
    </div>
  );
};
