// components/Button.jsx

const variants = {
  primary:
    'bg-red-600 text-white hover:bg-red-700 active:bg-red-800 shadow-sm shadow-red-600/20',
  ghost:
    'bg-transparent text-gray-700 hover:bg-gray-100 active:bg-gray-200',
}

const sizes = {
  sm: 'px-3.5 py-2 text-sm',
  md: 'px-4 py-2 text-sm sm:px-5 sm:py-2.5',
  lg: 'px-6 py-3 text-base sm:px-7 sm:py-3.5',
}

function Button({
  variant = 'primary',
  size = 'md',
  className = '',
  iconLeft = null,
  children,
  ...props
}) {
  return (
    <button
      className={`inline-flex items-center justify-center gap-2 rounded-xl font-semibold tracking-tight transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-600 focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 ${variants[variant]} ${sizes[size]} ${className}`}
      {...props}
    >
      {iconLeft && <span className="shrink-0">{iconLeft}</span>}
      {children}
    </button>
  )
}

export default Button