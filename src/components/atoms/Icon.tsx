interface IconProps {
  name: 'search' | 'chevron-down' | 'check' | 'alert' | 'inbox'
  size?: 'small' | 'medium' | 'large'
}

function Icon({ name, size = 'medium' }: IconProps) {
  return (
    <svg
      className={`icon icon--${size}`}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {name === 'search' && (
        <>
          <circle cx="10.5" cy="10.5" r="7" />
          <path d="M16 16l5 5" />
        </>
      )}
      {name === 'chevron-down' && <path d="M6 9l6 6 6-6" />}
      {name === 'check' && <path d="M4 12l5 5L20 6" />}
      {name === 'inbox' && (
        <path d="M3 13l4-8h10l4 8v6H3z M3 13h5l2 3h4l2-3h5" />
      )}
      {name === 'alert' && (
        <>
          <path d="M12 3L2 21h20L12 3Z" />
          <path d="M12 10v4m0 3v0" />
        </>
      )}
    </svg>
  )
}

export default Icon
