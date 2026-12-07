/**
 * Joins class names into one string and skips empty values.
 * Example: cn('px-4', isActive && 'bg-olive', className)
 */
export function cn(...classNames) {
  return classNames.filter(Boolean).join(' ')
}
