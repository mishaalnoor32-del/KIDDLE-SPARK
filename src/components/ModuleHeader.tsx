import type { AppRoute, ChildProfile } from '../types/kiddiespark';
import { getAvatarEmoji } from '../data/learningData';

interface ModuleHeaderProps {
  title: string;
  activeProfile: ChildProfile | null;
  onNavigate: (route: AppRoute) => void;
  showBack?: boolean;
}

export function ModuleHeader({
  title,
  activeProfile,
  onNavigate,
  showBack = true,
}: ModuleHeaderProps) {
  const avatarEmoji = getAvatarEmoji(activeProfile?.avatar);
  const displayName = activeProfile?.name || 'Kid';

  return (
    <header className="flex items-center justify-between gap-2 p-4 sticky top-0 bg-background/85 backdrop-blur-md z-20">
      <div className="flex items-center gap-2.5 sm:gap-3 min-w-0">
        {showBack && (
          <button
            type="button"
            onClick={() => onNavigate('/dashboard')}
            className="w-11 h-11 rounded-full bg-card kid-shadow flex items-center justify-center text-xl active:scale-90 transition-transform shrink-0 cursor-pointer"
            aria-label="Back to dashboard"
          >
            <span aria-hidden="true">⬅️</span>
          </button>
        )}
        <h1 className="font-display text-xl sm:text-2xl font-bold text-foreground truncate">
          {title}
        </h1>
      </div>

      <button
        type="button"
        onClick={() => onNavigate('/setup')}
        className="min-h-[44px] flex items-center gap-2 bg-card rounded-full pr-3 pl-2 py-1 kid-shadow active:scale-95 transition-transform shrink-0 cursor-pointer"
        aria-label={`Switch child profile, current profile ${displayName}`}
      >
        <span className="text-2xl leading-none" aria-hidden="true">
          {avatarEmoji}
        </span>
        <span
          title={displayName}
          className="font-bold text-sm text-foreground whitespace-nowrap max-w-[76px] sm:max-w-[160px] truncate"
        >
          {displayName}
        </span>
      </button>
    </header>
  );
}
