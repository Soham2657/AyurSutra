interface LeafIconProps {
  className?: string
  size?: number
}

export function LeafIcon({ className = "", size = 24 }: LeafIconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
    >
      <path
        d="M12 2C12 2 20 6 20 14C20 18.4183 16.4183 22 12 22C7.58172 22 4 18.4183 4 14C4 6 12 2 12 2Z"
        fill="currentColor"
        className="text-primary"
      />
      <path
        d="M12 2C12 2 8 6 8 10C8 12.2091 9.79086 14 12 14C14.2091 14 16 12.2091 16 10C16 6 12 2 12 2Z"
        fill="currentColor"
        className="text-accent opacity-70"
      />
      <path d="M12 2L12 22" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" className="text-primary/60" />
      <path
        d="M12 8C12 8 14 10 16 12"
        stroke="currentColor"
        strokeWidth="1"
        strokeLinecap="round"
        className="text-primary/40"
      />
    </svg>
  )
}
