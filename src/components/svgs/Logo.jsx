export default function Logo({ className }) {
  return (
    <svg
      className={className}
      viewBox="-2 3 290 48"
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      aria-label="Beauty Bucket"
    >
      <defs>
        <filter id="logo-shadow" x="-5%" y="-10%" width="110%" height="145%">
          <feDropShadow dx="0" dy="4.7" stdDeviation="0" floodColor="#5A404A" />
        </filter>
      </defs>
      <path
        filter="url(#logo-shadow)"
        fill="#F3D4CD"
        stroke="#775261"
        strokeWidth="4.69841"
        strokeLinejoin="round"
        paintOrder="stroke"
        d="PASTE THE d VALUE HERE"
      />
    </svg>
  );
}


