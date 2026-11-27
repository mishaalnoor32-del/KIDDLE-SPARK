import { useCallback, useEffect, useState } from 'react';
import type { ChildProfile, ModuleId, StarMap } from '../types/kiddiespark';

const PROFILES_KEY = 'kiddiespark_profiles';
const ACTIVE_PROFILE_KEY = 'ks_active_profile';
const starsKey = (profileId: string) => `kiddiespark_stars_${profileId}`;

const VALID_MODULES: ReadonlySet<ModuleId> = new Set([
  'alphabet',
  'numbers',
  'reading',
  'tracing',
  'coloring',
  'shapes',
]);

const memoryStore = new Map<string, string>();

export function safeGetItem(key: string): string | null {
  try {
    const val = window.localStorage.getItem(key);
    if (val !== null) {
      memoryStore.set(key, val);
      return val;
    }
  } catch {
    // Fallback to in-memory store when localStorage is unavailable
  }
  return memoryStore.get(key) ?? null;
}

export function safeSetItem(key: string, value: string): void {
  memoryStore.set(key, value);
  try {
    window.localStorage.setItem(key, value);
  } catch {
    // Ignore storage quota or private browsing restrictions; memoryStore keeps state
  }
}

export function safeRemoveItem(key: string): void {
  memoryStore.delete(key);
  try {
    window.localStorage.removeItem(key);
  } catch {
    // Ignore storage access errors
  }
}

function isValidProfile(item: unknown): item is ChildProfile {
  if (!item || typeof item !== 'object' || Array.isArray(item)) return false;
  const rec = item as Record<string, unknown>;
  return (
    typeof rec.id === 'string' &&
    rec.id.trim().length > 0 &&
    typeof rec.name === 'string' &&
    rec.name.trim().length > 0 &&
    typeof rec.avatar === 'string' &&
    typeof rec.age === 'number' &&
    Number.isFinite(rec.age)
  );
}

export function loadProfiles(): ChildProfile[] {
  try {
    const raw = safeGetItem(PROFILES_KEY);
    if (!raw) return [];
    const parsed: unknown = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed.filter(isValidProfile).map((p) => ({
      id: p.id,
      name: p.name.trim().slice(0, 40),
      avatar: p.avatar,
      age: Math.min(8, Math.max(2, Math.round(p.age))),
      createdAt:
        typeof p.createdAt === 'number' && Number.isFinite(p.createdAt)
          ? p.createdAt
          : Date.now(),
    }));
  } catch {
    return [];
  }
}

export function saveProfiles(profiles: ChildProfile[]): void {
  safeSetItem(PROFILES_KEY, JSON.stringify(profiles));
  window.dispatchEvent(new CustomEvent('profiles-updated'));
}

export function createChildProfile(input: {
  name: string;
  avatar: string;
  age: number;
}): ChildProfile {
  const existing = loadProfiles();
  const profile: ChildProfile = {
    id: `kid_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`,
    name: input.name.trim().slice(0, 40),
    avatar: input.avatar,
    age: Math.min(8, Math.max(2, Math.round(input.age))),
    createdAt: Date.now(),
  };
  const updated = [profile, ...existing];
  safeSetItem(ACTIVE_PROFILE_KEY, profile.id);
  saveProfiles(updated);
  return profile;
}

export function deleteChildProfile(profileId: string): void {
  const existing = loadProfiles().filter((p) => p.id !== profileId);
  const currentActive = safeGetItem(ACTIVE_PROFILE_KEY);
  if (currentActive === profileId) {
    if (existing[0]) {
      safeSetItem(ACTIVE_PROFILE_KEY, existing[0].id);
    } else {
      safeRemoveItem(ACTIVE_PROFILE_KEY);
    }
  }
  safeRemoveItem(starsKey(profileId));
  saveProfiles(existing);
}

export function useProfiles() {
  const [profiles, setProfiles] = useState<ChildProfile[]>([]);
  const [activeProfile, setActiveProfile] = useState<ChildProfile | null>(null);
  const [loading, setLoading] = useState(true);

  const reload = useCallback(() => {
    const list = loadProfiles();
    setProfiles(list);
    const savedId = safeGetItem(ACTIVE_PROFILE_KEY);
    const active = list.find((p) => p.id === savedId) || list[0] || null;
    setActiveProfile(active);
    if (active) {
      safeSetItem(ACTIVE_PROFILE_KEY, active.id);
    }
    setLoading(false);
  }, []);

  useEffect(() => {
    reload();
    const onUpdate = () => reload();
    window.addEventListener('profiles-updated', onUpdate);
    return () => window.removeEventListener('profiles-updated', onUpdate);
  }, [reload]);

  const setActive = useCallback((profile: ChildProfile) => {
    safeSetItem(ACTIVE_PROFILE_KEY, profile.id);
    setActiveProfile(profile);
    window.dispatchEvent(new CustomEvent('profiles-updated'));
  }, []);

  return { profiles, activeProfile, setActive, reload, loading };
}

export function getStars(profileId?: string): StarMap {
  if (!profileId) return {};
  try {
    const raw = safeGetItem(starsKey(profileId));
    if (!raw) return {};
    const parsed: unknown = JSON.parse(raw);
    if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) {
      return {};
    }
    const sanitized: StarMap = {};
    for (const [key, val] of Object.entries(
      parsed as Record<string, unknown>
    )) {
      if (VALID_MODULES.has(key as ModuleId)) {
        const num = typeof val === 'number' ? val : Number(val);
        sanitized[key as ModuleId] =
          Number.isFinite(num) && num >= 0 ? Math.floor(num) : 0;
      }
    }
    return sanitized;
  } catch {
    return {};
  }
}

export function addStars(
  profileId: string | undefined,
  module: ModuleId,
  amount = 1
): void {
  if (!profileId) return;
  const safeAmount =
    Number.isFinite(amount) && amount > 0 ? Math.floor(amount) : 1;
  const current = getStars(profileId);
  const prev = current[module] ?? 0;
  current[module] =
    (Number.isFinite(prev) && prev >= 0 ? prev : 0) + safeAmount;
  safeSetItem(starsKey(profileId), JSON.stringify(current));
  window.dispatchEvent(
    new CustomEvent('stars-updated', { detail: { profileId } })
  );
}

export function useStars(profileId?: string): StarMap {
  const [stars, setStars] = useState<StarMap>(() => getStars(profileId));

  useEffect(() => {
    setStars(getStars(profileId));
    const handler = (event: Event) => {
      const custom = event as CustomEvent<{ profileId?: string }>;
      if (!profileId || custom.detail?.profileId === profileId) {
        setStars(getStars(profileId));
      }
    };
    window.addEventListener('stars-updated', handler);
    return () => window.removeEventListener('stars-updated', handler);
  }, [profileId]);

  return stars;
}
