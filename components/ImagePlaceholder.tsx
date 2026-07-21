import React from 'react'
import { Image as ImageIcon, LucideIcon } from 'lucide-react'

interface ImagePlaceholderProps {
  className?: string
  iconSize?: number
  icon?: LucideIcon
  children?: React.ReactNode
}

/**
 * Neutral surface used in place of real photography.
 * Keeps layout dimensions intact while the app awaits real interior imagery.
 */
export default function ImagePlaceholder({
  className = '',
  iconSize = 28,
  icon: Icon = ImageIcon,
  children,
}: ImagePlaceholderProps) {
  return (
    <div className={`relative bg-brand-surface ${className}`}>
      <div className="absolute inset-0 flex items-center justify-center">
        <Icon size={iconSize} strokeWidth={1.25} className="text-brand-secondary/25" />
      </div>
      {children}
    </div>
  )
}
