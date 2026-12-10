import React from 'react';

export const CHILD_AVATARS = [
  { id: 'aya', name: 'Aya', emoji: '👧🏾', tone: 'bg-[#FFE6D5]' },
  { id: 'kofi', name: 'Kofi', emoji: '👦🏿', tone: 'bg-[#DDF3E7]' },
  { id: 'amina', name: 'Amina', emoji: '👧🏽', tone: 'bg-[#E8E1FF]' },
  { id: 'yann', name: 'Yann', emoji: '🧒🏾', tone: 'bg-[#DCEEFF]' },
  { id: 'sali', name: 'Sali', emoji: '👩🏾‍🚀', tone: 'bg-[#FFF0C9]' },
  { id: 'eli', name: 'Eli', emoji: '👨🏿‍🚀', tone: 'bg-[#FCE0E8]' },
  { id: 'naya', name: 'Naya', emoji: '🧑🏽‍🎨', tone: 'bg-[#E1F2F4]' },
  { id: 'noe', name: 'Noé', emoji: '🧑🏿‍🔬', tone: 'bg-[#F1E8D8]' },
] as const;

export type ChildAvatarId = typeof CHILD_AVATARS[number]['id'];

interface AvatarPickerProps {
  value: string;
  onChange: (avatarId: ChildAvatarId) => void;
  compact?: boolean;
}

export const AvatarPicker: React.FC<AvatarPickerProps> = ({ value, onChange, compact = false }) => (
  <div className="grid grid-cols-4 gap-2 sm:gap-3" role="radiogroup" aria-label="Choisis ton avatar">
    {CHILD_AVATARS.map((avatar) => {
      const active = value === avatar.id;
      return (
        <button
          key={avatar.id}
          type="button"
          role="radio"
          aria-checked={active}
          aria-label={`Avatar ${avatar.name}`}
          onClick={() => onChange(avatar.id)}
          className={`group flex flex-col items-center gap-1.5 rounded-xl border-2 p-2 transition-all duration-150 cursor-pointer active:translate-y-0.5 ${active ? 'border-light-primary bg-light-surface-container shadow-sm ring-2 ring-light-primary/15' : 'border-light-outline-variant bg-light-surface-container-lowest hover:border-light-primary/50 hover:-translate-y-0.5'}`}
        >
          <span className={`flex items-center justify-center rounded-full ${compact ? 'h-11 w-11 text-2xl' : 'h-14 w-14 text-3xl'} ${avatar.tone}`} aria-hidden="true">
            {avatar.emoji}
          </span>
          <span className="font-label text-label-sm text-light-on-surface">{avatar.name}</span>
          {active && <span className="font-label text-[10px] text-light-primary">Choisi</span>}
        </button>
      );
    })}
  </div>
);
