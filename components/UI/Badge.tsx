import { HTMLAttributes, forwardRef } from 'react';
import { cn } from '@/lib/utils';
import { 
  CheckCircle, 
  Clock, 
  AlertCircle, 
  PlayCircle,
  ArrowUp,
  ArrowDown,
  Minus
} from 'lucide-react';

export type BadgeVariant = 'default' | 'secondary' | 'success' | 'warning' | 'error' | 'outline';

interface BadgeProps extends HTMLAttributes<HTMLDivElement> {
  variant?: BadgeVariant;
  size?: 'sm' | 'md';
}

const Badge = forwardRef<HTMLDivElement, BadgeProps>(
  ({ className, variant = 'default', size = 'md', ...props }, ref) => {
    return (
      <div
        ref={ref}
        className={cn(
          'inline-flex items-center rounded-full border font-semibold transition-colors focus:outline-none focus:ring-2 focus:ring-offset-2',
          {
            // Variants
            'border-transparent bg-blue-100 text-blue-800': variant === 'default',
            'border-transparent bg-gray-100 text-gray-900': variant === 'secondary',
            'border-transparent bg-green-100 text-green-800': variant === 'success',
            'border-transparent bg-yellow-100 text-yellow-800': variant === 'warning',
            'border-transparent bg-red-100 text-red-800': variant === 'error',
            'border-gray-300 bg-transparent text-gray-900': variant === 'outline',
            
            // Sizes
            'px-2 py-0.5 text-xs gap-1': size === 'sm',
            'px-2.5 py-0.5 text-sm gap-1.5': size === 'md',
          },
          className
        )}
        {...props}
      />
    );
  }
);

Badge.displayName = 'Badge';

// Specialized Badge Components
const statusIcons = {
  completed: CheckCircle,
  in_progress: PlayCircle,
  blocked: AlertCircle,
  pending: Clock,
};

const priorityIcons = {
  high: ArrowUp,
  medium: Minus,
  low: ArrowDown,
};

interface StatusBadgeProps extends Omit<BadgeProps, 'variant'> {
  status: string;
}

const StatusBadge = forwardRef<HTMLDivElement, StatusBadgeProps>(
  ({ status, size = 'md', ...props }, ref) => {
    const StatusIcon = statusIcons[status as keyof typeof statusIcons] || Clock;
    const variant = getStatusVariant(status);
    
    return (
      <Badge
        ref={ref}
        variant={variant}
        size={size}
        {...props}
      >
        <StatusIcon className={cn(
          size === 'sm' ? 'h-3 w-3' : 'h-3.5 w-3.5'
        )} />
        {status.replace('_', ' ')}
      </Badge>
    );
  }
);
StatusBadge.displayName = 'StatusBadge';

interface PriorityBadgeProps extends Omit<BadgeProps, 'variant'> {
  priority: string;
}

const PriorityBadge = forwardRef<HTMLDivElement, PriorityBadgeProps>(
  ({ priority, size = 'md', ...props }, ref) => {
    const PriorityIcon = priorityIcons[priority as keyof typeof priorityIcons] || Minus;
    const variant = getPriorityVariant(priority);
    
    return (
      <Badge
        ref={ref}
        variant={variant}
        size={size}
        {...props}
      >
        <PriorityIcon className={cn(
          size === 'sm' ? 'h-3 w-3' : 'h-3.5 w-3.5'
        )} />
        {priority}
      </Badge>
    );
  }
);
PriorityBadge.displayName = 'PriorityBadge';

// Helper functions with proper return types
function getStatusVariant(status: string): BadgeVariant {
  switch (status) {
    case 'completed': return 'success';
    case 'in_progress': return 'default';
    case 'blocked': return 'error';
    case 'pending': return 'warning';
    default: return 'secondary';
  }
}

function getPriorityVariant(priority: string): BadgeVariant {
  switch (priority) {
    case 'high': return 'error';
    case 'medium': return 'warning';
    case 'low': return 'success';
    default: return 'secondary';
  }
}

export { Badge, StatusBadge, PriorityBadge };