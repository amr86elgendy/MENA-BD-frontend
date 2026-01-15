import * as React from 'react'
import { cn } from '@/lib/utils'
import { Check } from 'lucide-react'

export interface CheckboxProps extends React.InputHTMLAttributes<HTMLInputElement> {}

export function Checkbox({
  className,
  checked,
  onCheckedChange,
  ...props
}: CheckboxProps & {
  onCheckedChange?: (checked: boolean) => void
}) {
  const [isChecked, setIsChecked] = React.useState(checked || false)

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newChecked = e.target.checked
    setIsChecked(newChecked)
    onCheckedChange?.(newChecked)
  }

  return (
    <div className="relative inline-flex items-center">
      <input
        type="checkbox"
        className="sr-only"
        checked={isChecked}
        onChange={handleChange}
        {...props}
      />
      <div
        className={cn(
          'h-4 w-4 rounded border-2 border-gray-300 flex items-center justify-center transition-colors',
          isChecked && 'bg-primary border-primary',
          className,
        )}
        onClick={() => {
          setIsChecked(!isChecked)
          onCheckedChange?.(!isChecked)
        }}
      >
        {isChecked && <Check className="h-3 w-3 text-white" />}
      </div>
    </div>
  )
}
