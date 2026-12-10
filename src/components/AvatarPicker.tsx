import React from 'react';

const AVATARS = [
  { id: 'aya', name: 'Aya', skin: '#9A5B3D', hair: '#241713', shirt: '#E86A00', bg: '#FFE7D8', hairStyle: 'puffs' },
  { id: 'kofi', name: 'Kofi', skin: '#6E402F', hair: '#171313', shirt: '#009E60', bg: '#DDF3E7', hairStyle: 'short' },
  { id: 'amina', name: 'Amina', skin: '#B97854', hair: '#30201B', shirt: '#7C4DFF', bg: '#EAE2FF', hairStyle: 'braids' },
  { id: 'yann', name: 'Yann', skin: '#8A543B', hair: '#211815', shirt: '#0284C7', bg: '#DCEEFF', hairStyle: 'curls' },
  { id: 'sali', name: 'Sali', skin: '#75442F', hair: '#201513', shirt: '#D97706', bg: '#FFF0C9', hairStyle: 'puffs' },
  { id: 'eli', name: 'Eli', skin: '#5B382B', hair: '#171313', shirt: '#D94F75', bg: '#FCE0E8', hairStyle: 'short' },
  { id: 'naya', name: 'Naya', skin: '#A96A4B', hair: '#35211B', shirt: '#168C91', bg: '#E1F2F4', hairStyle: 'braids' },
  { id: 'noe', name: 'Noé', skin: '#70432F', hair: '#241713', shirt: '#6D78A8', bg: '#F1E8D8', hairStyle: 'curls' },
] as const;

export type ChildAvatarId = typeof AVATARS[number]['id'];

interface ChildAvatarProps {
  avatarId?: string;
  className?: string;
}

export const ChildAvatar: React.FC<ChildAvatarProps> = ({ avatarId = 'aya', className = 'w-14 h-14' }) => {
  const avatar = AVATARS.find((item) => item.id === avatarId) || AVATARS[0];
  return (
    <svg viewBox="0 0 96 96" role="img" aria-label={`Avatar illustré de ${avatar.name}`} className={className}>
      <circle cx="48" cy="48" r="47" fill={avatar.bg} />
      <path d="M12 96c2-19 15-29 36-29s34 10 36 29" fill={avatar.shirt} />
      <path d="M39 65h18v13H39z" fill={avatar.skin} />
      <ellipse cx="26" cy="47" rx="6" ry="9" fill={avatar.skin} />
      <ellipse cx="70" cy="47" rx="6" ry="9" fill={avatar.skin} />
      {avatar.hairStyle === 'puffs' && <><circle cx="24" cy="25" r="13" fill={avatar.hair}/><circle cx="72" cy="25" r="13" fill={avatar.hair}/></>}
      {avatar.hairStyle === 'curls' && <path d="M22 43c-7-24 8-34 26-34s33 10 26 34c-5-8-10-11-15-12-10 8-23 8-37 12z" fill={avatar.hair}/>}
      {avatar.hairStyle === 'short' && <path d="M23 44c-5-23 5-34 25-34s30 11 25 34c-7-8-15-11-25-11S30 36 23 44z" fill={avatar.hair}/>}
      {avatar.hairStyle === 'braids' && <><path d="M23 45c-4-23 7-35 25-35s29 12 25 35c-7-8-15-12-25-12S30 37 23 45z" fill={avatar.hair}/><path d="M22 42c-3 12-2 23 3 31M74 42c3 12 2 23-3 31" stroke={avatar.hair} strokeWidth="5" strokeLinecap="round" fill="none"/></>}
      <ellipse cx="48" cy="47" rx="25" ry="29" fill={avatar.skin} />
      {avatar.hairStyle !== 'braids' && <path d="M23 42c-3-19 8-32 25-32s28 13 25 32c-8-9-16-13-25-13S31 33 23 42z" fill={avatar.hair}/>}
      <ellipse cx="39" cy="48" rx="2.2" ry="2.8" fill="#241912" />
      <ellipse cx="57" cy="48" rx="2.2" ry="2.8" fill="#241912" />
      <path d="M42 60c4 4 8 4 12 0" stroke="#713D32" strokeWidth="2.4" strokeLinecap="round" fill="none" />
      <circle cx="31" cy="56" r="3" fill="#E98C78" opacity=".45" />
      <circle cx="65" cy="56" r="3" fill="#E98C78" opacity=".45" />
      <path d="M31 78c5-5 11-7 17-7s12 2 17 7" stroke="#FFFFFF" strokeWidth="2" opacity=".65" fill="none" />
    </svg>
  );
};

interface AvatarPickerProps {
  value: string;
  onChange: (avatarId: ChildAvatarId) => void;
  compact?: boolean;
}

export const AvatarPicker: React.FC<AvatarPickerProps> = ({ value, onChange, compact = false }) => (
  <div className="grid grid-cols-4 gap-2 sm:gap-3" role="radiogroup" aria-label="Choisis ton avatar">
    {AVATARS.map((avatar) => {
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
          <ChildAvatar avatarId={avatar.id} className={compact ? 'h-11 w-11' : 'h-14 w-14'} />
          <span className="font-label text-label-sm text-light-on-surface">{avatar.name}</span>
          {active && <span className="font-label text-[10px] text-light-primary">Choisi</span>}
        </button>
      );
    })}
  </div>
);
