interface KinetiqLogoProps {
  className?: string;
}

export function KinetiqLogo({className = 'h-7 w-auto'}: KinetiqLogoProps) {
  return (
    <span className="inline-flex items-center select-none">
      <svg
        viewBox="0 0 218 34"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={className}
        role="img"
        aria-label="KINETIQ"
      >
        {/* K */}
        <path
          d="M2 4H7.6V15.4L19.4 4H26.6L13.8 16.3L27.4 30H19.9L7.6 17.5V30H2V4Z"
          fill="#F5F7FA"
        />
        {/* I */}
        <path d="M35 4H40.6V30H35V4Z" fill="#F5F7FA" />
        {/* N */}
        <path
          d="M50 4H56L70.8 22.1V4H76.4V30H70.7L55.6 11.5V30H50V4Z"
          fill="#F5F7FA"
        />
        {/* E */}
        <path
          d="M86.5 4H110.2V8.8H92.1V14.4H108.4V19.1H92.1V25.2H110.6V30H86.5V4Z"
          fill="#F5F7FA"
        />
        {/* T */}
        <path
          d="M117.5 4H143.5V8.9H133.3V30H127.7V8.9H117.5V4Z"
          fill="#F5F7FA"
        />
        {/* I */}
        <path d="M151 4H156.6V30H151V4Z" fill="#F5F7FA" />
        {/* Q with extended geometric tail matching mockup */}
        <path
          fillRule="evenodd"
          clipRule="evenodd"
          d="M174.5 4C168.4 4 164.5 7.9 164.5 14V20C164.5 26.1 168.4 30 174.5 30H190.2L197.4 33.8H205.5L196.4 29C200.5 27.6 202.8 24.4 202.8 20V14C202.8 7.9 198.9 4 192.8 4H174.5ZM175.4 8.9H191.9C195.2 8.9 197.1 10.8 197.1 14.3V19.7C197.1 23.2 195.2 25.1 191.9 25.1H189.2L183.1 21.8H176.2L181.6 25.1H175.4C172.1 25.1 170.2 23.2 170.2 19.7V14.3C170.2 10.8 172.1 8.9 175.4 8.9Z"
          fill="#F5F7FA"
        />
      </svg>
    </span>
  );
}
