import React from 'react';
import { X } from 'lucide-react';

export type TagColor = 'teal' | 'purple' | 'orange' | 'green' | 'amber';

interface SkillTagProps {
  label: string;
  color?: TagColor;
  removable?: boolean;
  onRemove?: () => void;
  className?: string;
}

const colorMap: Record<TagColor, { bg: string; border: string; text: string }> = {
  teal: { bg: 'bg-[var(--teal-light)]', border: 'border-[var(--teal)]', text: 'text-[var(--teal)]' },
  purple: { bg: 'bg-purple-100', border: 'border-[var(--purple)]', text: 'text-[var(--purple)]' },
  orange: { bg: 'bg-orange-100', border: 'border-[var(--orange)]', text: 'text-[var(--orange)]' },
  green: { bg: 'bg-green-100', border: 'border-[var(--green)]', text: 'text-[var(--green)]' },
  amber: { bg: 'bg-amber-100', border: 'border-[var(--amber)]', text: 'text-[var(--amber)]' },
};

export function SkillTag({
  label,
  color = 'teal',
  removable = false,
  onRemove,
  className = '',
}: SkillTagProps) {
  const colors = colorMap[color];

  return (
    <span
      className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-[var(--radius-pill)] border ${colors.bg} ${colors.border} ${colors.text} text-xs font-medium ${className}`}
    >
      {label}
      {removable && (
        <button
          onClick={onRemove}
          className="hover:opacity-70 transition-opacity"
          aria-label="Remove tag"
        >
          <X className="w-3 h-3" />
        </button>
      )}
    </span>
  );
}
