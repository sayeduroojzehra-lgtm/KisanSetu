import { cn } from '../../utils/cn';

interface CropAvatarProps {
  icon: string;
  gradient: string;
  className?: string;
}

export default function CropAvatar({ icon, gradient, className }: CropAvatarProps) {
  return (
    <div
      className={cn(
        'flex items-center justify-center rounded-xl bg-gradient-to-br shadow-inner',
        gradient,
        className ?? 'h-14 w-14 text-3xl',
      )}
      aria-hidden="true"
    >
      <span>{icon}</span>
    </div>
  );
}
