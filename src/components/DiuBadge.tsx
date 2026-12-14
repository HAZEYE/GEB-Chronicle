export function DiuMicroMark({ className = "h-3.5 w-3.5" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      {/* Minimalist 6-petal Daffodil / DIU geometric micro-emblem */}
      <circle cx="12" cy="12" r="2.6" fill="currentColor" />
      <path
        d="M12 3.2C13.4 5.2 13.4 7.4 12 8.8C10.6 7.4 10.6 5.2 12 3.2Z"
        fill="currentColor"
        opacity="0.72"
      />
      <path
        d="M12 20.8C13.4 18.8 13.4 16.6 12 15.2C10.6 16.6 10.6 18.8 12 20.8Z"
        fill="currentColor"
        opacity="0.72"
      />
      <path
        d="M4.4 7.6C6.8 7.4 8.7 8.5 9.2 10.4C7.3 10.9 5.4 9.8 4.4 7.6Z"
        fill="currentColor"
        opacity="0.58"
      />
      <path
        d="M19.6 16.4C17.2 16.6 15.3 15.5 14.8 13.6C16.7 13.1 18.6 14.2 19.6 16.4Z"
        fill="currentColor"
        opacity="0.58"
      />
      <path
        d="M19.6 7.6C18.6 9.8 16.7 10.9 14.8 10.4C15.3 8.5 17.2 7.4 19.6 7.6Z"
        fill="currentColor"
        opacity="0.58"
      />
      <path
        d="M4.4 16.4C5.4 14.2 7.3 13.1 9.2 13.6C8.7 15.5 6.8 16.6 4.4 16.4Z"
        fill="currentColor"
        opacity="0.58"
      />
    </svg>
  );
}
