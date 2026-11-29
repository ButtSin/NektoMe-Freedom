import type { IconProps } from './types';

function IconClockArrow({ size = '1rem' }: IconProps) {
  return (
    <svg
      xmlns='http://www.w3.org/2000/svg'
      width={size}
      height={size}
      fill='none'
      viewBox='0 0 16 16'
    >
      <path
        fill='#18181b'
        fill-rule='evenodd'
        d='M1.5 8c0-3.5898 2.9101-6.5 6.5-6.5s6.5 2.9101 6.5 6.5c0 3.3026-2.4623 6.0288-5.6516 6.445a.75.75 0 1 1-.1941-1.4873C11.1063 12.6377 13 10.5394 13 8c0-2.7614-2.2386-5-5-5S3 5.2386 3 8c0 1.3984.5734 2.6626 1.5 3.5708V10.25a.75.75 0 0 1 1.5 0v3a.75.75 0 0 1-.75.75h-3a.75.75 0 0 1 0-1.5h1.0596C2.1896 11.3327 1.5 9.7468 1.5 8M8 4.25a.75.75 0 0 1 .75.75v2.625l1.0333.775a.75.75 0 1 1-.9 1.2L7.55 8.6a.75.75 0 0 1-.3-.6V5A.75.75 0 0 1 8 4.25'
        clip-rule='evenodd'
      />
    </svg>
  );
}

export default IconClockArrow;
