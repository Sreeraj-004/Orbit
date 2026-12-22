export default function Logo({ tone = "light" }) {
  return (
    <div className={`brand brand-${tone}`}>
      <svg className="brand-mark" viewBox="0 0 32 22" aria-hidden="true">
        <path
          d="M6 16.5c.4-4.6 3.4-8 7.6-8 1.3 0 2.4.3 3.4.8C16.2 6.2 13.8 4 10.2 4 5.6 4 2.5 7.8 2.5 12.2c0 2.6 1.1 4.6 2.8 5.8"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
        />
        <path
          d="M16.5 6.5h7.2c2.3 0 4.1 1.7 4.1 3.8 0 2.2-1.8 3.9-4.1 3.9h-4.2l5.4 5"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
      <span className="brand-word">
        Five<span>9</span>
      </span>
    </div>
  );
}
