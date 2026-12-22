export default function Avatar({ size = 46 }) {
  return (
    <svg className="avatar" width={size} height={size} viewBox="0 0 80 80" aria-hidden="true">
      <circle cx="40" cy="40" r="40" fill="#d5e4f2" />
      <circle cx="40" cy="32" r="14" fill="#f0c2a4" />
      <path d="M18 74c4-16 14-24 22-24s18 8 22 24" fill="#24527a" />
      <path d="M27 30c1-8 6-14 13-14 8 0 13 6 14 14-4-2-8-3-13.5-3S31 28 27 30z" fill="#3a2a24" />
      <circle cx="34" cy="33" r="1.4" fill="#3a2a24" />
      <circle cx="46" cy="33" r="1.4" fill="#3a2a24" />
      <path d="M35 39c1.6 2 8 2 10 0" fill="none" stroke="#c4897a" strokeWidth="1.2" strokeLinecap="round" />
    </svg>
  );
}
