import { motion, type HTMLMotionProps } from 'framer-motion'

interface ButtonProps extends Omit<HTMLMotionProps<'button'>, 'children'> {
  variant?: 'primary' | 'secondary' | 'ghost'
  loading?: boolean
  glow?: boolean
  children?: React.ReactNode
}

export function Button({
  children,
  variant = 'primary',
  loading = false,
  glow = true,
  disabled,
  className = '',
  ...props
}: ButtonProps) {
  const isDisabled = disabled || loading

  return (
    <motion.button
      type="button"
      className={`btn btn-${variant} ${glow ? 'btn-glow' : ''} ${className}`}
      disabled={isDisabled}
      whileHover={isDisabled ? undefined : { scale: 1.02 }}
      whileTap={isDisabled ? undefined : { scale: 0.98 }}
      {...props}
    >
      {loading ? (
        <span className="btn-loading" aria-hidden="true">
          <span className="spinner-ring" />
        </span>
      ) : (
        children
      )}
      {loading && <span className="sr-only">Loading</span>}
    </motion.button>
  )
}
