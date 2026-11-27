import { useState } from 'react';
import { AVATARS, getAvatarEmoji } from '../data/learningData';
import type { AppRoute, ChildProfile } from '../types/kiddiespark';
import { createChildProfile, deleteChildProfile } from '../utils/storage';
import { playSuccessChime, playTapPop } from '../utils/feedback';

interface SetupPageProps {
  profiles: ChildProfile[];
  activeProfile: ChildProfile | null;
  onSelectProfile: (profile: ChildProfile) => void;
  onNavigate: (route: AppRoute) => void;
}

export function SetupPage({
  profiles,
  activeProfile,
  onSelectProfile,
  onNavigate,
}: SetupPageProps) {
  const [name, setName] = useState('');
  const [avatar, setAvatar] = useState(AVATARS[0].id);
  const [age, setAge] = useState(4);
  const [errorMsg, setErrorMsg] = useState('');
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = name.trim();
    if (!trimmed) {
      setErrorMsg("Please enter your child's name");
      return;
    }
    setErrorMsg('');
    playSuccessChime();
    createChildProfile({ name: trimmed, avatar, age });
    onNavigate('/dashboard');
  };

  const handleChooseExisting = (profile: ChildProfile) => {
    playTapPop();
    setConfirmDeleteId(null);
    onSelectProfile(profile);
    onNavigate('/dashboard');
  };

  return (
    <div className="min-h-dvh p-4 sm:p-5 max-w-md md:max-w-xl mx-auto pb-12">
      <header className="flex items-center justify-between gap-2 mt-2 mb-1">
        {activeProfile ? (
          <button
            type="button"
            onClick={() => onNavigate('/dashboard')}
            className="w-11 h-11 rounded-full bg-card kid-shadow flex items-center justify-center text-xl active:scale-90 transition-transform shrink-0 cursor-pointer"
            aria-label="Back to dashboard"
          >
            <span aria-hidden="true">⬅️</span>
          </button>
        ) : (
          <div className="w-11 shrink-0" aria-hidden="true" />
        )}
        <h1 className="font-display text-2xl sm:text-3xl font-bold text-center text-primary">
          <span aria-hidden="true">👋 </span>Let&apos;s set up!
        </h1>
        <div className="w-11 shrink-0" aria-hidden="true" />
      </header>

      <p className="text-center text-muted-foreground mb-6">
        Tell us about your little learner
      </p>

      <main>
        {profiles.length > 0 && (
          <section aria-label="Existing profiles" className="mb-6">
            <p className="font-bold mb-2 text-foreground">Existing profiles</p>
            <div className="flex flex-wrap gap-2.5">
              {profiles.map((p) => {
                const isSelected = p.id === activeProfile?.id;
                const isConfirming = confirmDeleteId === p.id;
                return (
                  <div
                    key={p.id}
                    className={`flex flex-wrap items-center gap-1 max-w-full bg-card rounded-3xl pl-2 pr-1 py-1 kid-shadow ${
                      isSelected ? 'ring-2 ring-primary' : ''
                    }`}
                  >
                    <button
                      type="button"
                      onClick={() => handleChooseExisting(p)}
                      className="min-h-[44px] min-w-0 flex items-center gap-2 pr-2 active:scale-95 transition-transform cursor-pointer"
                    >
                      <span className="text-2xl shrink-0" aria-hidden="true">
                        {getAvatarEmoji(p.avatar)}
                      </span>
                      <span className="font-bold text-sm text-foreground truncate max-w-[140px]">
                        {p.name}
                      </span>
                    </button>

                    {isConfirming ? (
                      <div className="flex items-center gap-1 pr-1">
                        <button
                          type="button"
                          onClick={() => {
                            deleteChildProfile(p.id);
                            setConfirmDeleteId(null);
                          }}
                          className="min-h-[44px] px-3 rounded-full bg-destructive text-white font-bold text-xs active:scale-95 transition-transform cursor-pointer"
                        >
                          Remove?
                        </button>
                        <button
                          type="button"
                          onClick={() => setConfirmDeleteId(null)}
                          className="min-h-[44px] px-3 rounded-full bg-muted text-foreground font-bold text-xs active:scale-95 transition-transform cursor-pointer"
                        >
                          Cancel
                        </button>
                      </div>
                    ) : (
                      <button
                        type="button"
                        onClick={() => {
                          playTapPop();
                          setConfirmDeleteId(p.id);
                        }}
                        className="min-w-[44px] min-h-[44px] rounded-full bg-muted text-foreground hover:text-destructive flex items-center justify-center text-sm font-bold cursor-pointer shrink-0"
                        aria-label={`Remove ${p.name}`}
                        title={`Remove ${p.name}`}
                      >
                        <span aria-hidden="true">✕</span>
                      </button>
                    )}
                  </div>
                );
              })}
            </div>
          </section>
        )}

        <form
          onSubmit={handleSave}
          className="bg-card rounded-3xl p-5 md:p-6 kid-shadow space-y-5"
        >
          <div>
            <label
              htmlFor="child-name-input"
              className="block font-bold mb-2 text-foreground"
            >
              Child&apos;s Name
            </label>
            <input
              id="child-name-input"
              type="text"
              value={name}
              onChange={(e) => {
                setName(e.target.value);
                if (errorMsg) setErrorMsg('');
              }}
              placeholder="e.g. Amara, Mateo, or Leo"
              maxLength={40}
              className="w-full min-h-14 px-4 py-2.5 rounded-2xl bg-background border-2 border-border focus:border-primary text-lg"
            />
            {errorMsg && (
              <p
                role="alert"
                className="text-destructive text-sm font-medium mt-2"
              >
                {errorMsg}
              </p>
            )}
          </div>

          <div>
            <p className="block font-bold mb-2 text-foreground">
              Pick an avatar
            </p>
            <div className="grid grid-cols-4 gap-2.5 sm:gap-3">
              {AVATARS.map((item) => {
                const selected = avatar === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => {
                      playTapPop();
                      setAvatar(item.id);
                    }}
                    className={`aspect-square rounded-3xl flex items-center justify-center text-3xl sm:text-4xl transition-all active:scale-90 cursor-pointer ${
                      selected
                        ? 'bg-primary text-white kid-shadow scale-105 ring-4 ring-primary/30'
                        : 'bg-background kid-shadow hover:scale-[1.03]'
                    }`}
                    aria-label={item.label}
                    aria-pressed={selected}
                  >
                    <span aria-hidden="true">{item.emoji}</span>
                  </button>
                );
              })}
            </div>
          </div>

          <div>
            <label
              htmlFor="child-age-range"
              className="block font-bold mb-2 text-foreground"
            >
              Age: <span className="tabular-nums">{age}</span> years
            </label>
            <input
              id="child-age-range"
              type="range"
              min={2}
              max={8}
              value={age}
              onChange={(e) => setAge(Number(e.target.value))}
              className="w-full accent-primary cursor-pointer"
            />
            <div className="flex justify-between text-xs text-muted-foreground mt-1 tabular-nums">
              <span>2 yrs</span>
              <span>5 yrs</span>
              <span>8 yrs</span>
            </div>
          </div>

          <button
            type="submit"
            className="w-full min-h-14 py-3 px-4 rounded-2xl bg-primary text-white font-bold text-lg kid-shadow active:scale-95 flex items-center justify-center transition-transform cursor-pointer"
          >
            <span aria-hidden="true">✨ </span>Start Playing
          </button>
        </form>
      </main>
    </div>
  );
}
