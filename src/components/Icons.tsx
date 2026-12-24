import React from 'react';

interface IconProps {
  className?: string;
  size?: number;
}

export const ArrowUpRightIcon: React.FC<IconProps> = ({ className, size = 14 }) => (
  <svg
    className={className}
    width={size}
    height={size}
    viewBox="0 0 16 16"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.5"
    strokeLinecap="square"
    aria-hidden="true"
  >
    <line x1="4.5" y1="11.5" x2="11.5" y2="4.5" />
    <polyline points="6,4.5 11.5,4.5 11.5,10" />
  </svg>
);

export const PlusIcon: React.FC<IconProps> = ({ className, size = 14 }) => (
  <svg
    className={className}
    width={size}
    height={size}
    viewBox="0 0 16 16"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.5"
    strokeLinecap="square"
    aria-hidden="true"
  >
    <line x1="8" y1="3" x2="8" y2="13" />
    <line x1="3" y1="8" x2="13" y2="8" />
  </svg>
);

export const MenuIcon: React.FC<IconProps> = ({ className, size = 18 }) => (
  <svg
    className={className}
    width={size}
    height={size}
    viewBox="0 0 20 20"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.5"
    strokeLinecap="square"
    aria-hidden="true"
  >
    <line x1="3" y1="6" x2="17" y2="6" />
    <line x1="3" y1="10" x2="17" y2="10" />
    <line x1="3" y1="14" x2="17" y2="14" />
  </svg>
);

export const CloseIcon: React.FC<IconProps> = ({ className, size = 18 }) => (
  <svg
    className={className}
    width={size}
    height={size}
    viewBox="0 0 20 20"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.5"
    strokeLinecap="square"
    aria-hidden="true"
  >
    <line x1="5" y1="5" x2="15" y2="15" />
    <line x1="15" y1="5" x2="5" y2="15" />
  </svg>
);

export const ArrowLeftIcon: React.FC<IconProps> = ({ className, size = 14 }) => (
  <svg
    className={className}
    width={size}
    height={size}
    viewBox="0 0 16 16"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.5"
    strokeLinecap="square"
    aria-hidden="true"
  >
    <line x1="13" y1="8" x2="3.5" y2="8" />
    <polyline points="7.5,4 3.5,8 7.5,12" />
  </svg>
);

export const CopyIcon: React.FC<IconProps> = ({ className, size = 13 }) => (
  <svg
    className={className}
    width={size}
    height={size}
    viewBox="0 0 16 16"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.4"
    strokeLinecap="square"
    aria-hidden="true"
  >
    <rect x="5" y="5" width="8" height="8" />
    <polyline points="3,11 3,3 11,3" />
  </svg>
);

export const CheckIcon: React.FC<IconProps> = ({ className, size = 13 }) => (
  <svg
    className={className}
    width={size}
    height={size}
    viewBox="0 0 16 16"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.6"
    strokeLinecap="square"
    aria-hidden="true"
  >
    <polyline points="3,8.5 6.5,12 13,4.5" />
  </svg>
);
