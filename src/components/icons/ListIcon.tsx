interface ListIconProps {
  className?: string
}

const ListIcon = ({ className }: ListIconProps) => (
  <svg
    className={className}
    xmlns="http://www.w3.org/2000/svg"
    width="16"
    height="16"
    viewBox="0 0 16 16"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.5"
    strokeLinecap="round"
    aria-hidden="true"
  >
    <path d="M6 3.5h9M6 8h9M6 12.5h9" />
    <circle cx="2.5" cy="3.5" r="1.25" fill="currentColor" stroke="none" />
    <circle cx="2.5" cy="8" r="1.25" fill="currentColor" stroke="none" />
    <circle cx="2.5" cy="12.5" r="1.25" fill="currentColor" stroke="none" />
  </svg>
)

export default ListIcon
