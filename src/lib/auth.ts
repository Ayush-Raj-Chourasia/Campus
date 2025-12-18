export type RawServerUser = any;

const SOURCE_FIELDS = [
  'name',
  'email',
  'college',
  'department',
  'year',
  'phone',
  'profilePicture',
];

/**
 * Normalize server user object into the frontend shape and merge with local signupData
 * Prefers signupData for the fields considered source-of-truth.
 */
export function normalizeAndStoreUser(serverUser: RawServerUser, signupDataRaw?: any) {
  const signupData = typeof signupDataRaw === 'string'
    ? (() => { try { return JSON.parse(signupDataRaw); } catch (e) { return {}; } })()
    : signupDataRaw || {};

  // existing stored user (if any)
  const existingRaw = sessionStorage.getItem('currentUser');
  const existing = existingRaw ? JSON.parse(existingRaw) : {};

  const merged = {
    // frontend-friendly canonical keys
    fullName: signupData.name ?? serverUser?.name ?? existing.fullName ?? '',
    collegeEmail: signupData.email ?? serverUser?.email ?? existing.collegeEmail ?? '',
    college: signupData.college ?? serverUser?.college ?? existing.college ?? '',
    branch: signupData.branch ?? serverUser?.department ?? existing.branch ?? '',
    year: signupData.year ?? serverUser?.year ?? existing.year ?? '',
    phoneNumber: signupData.phoneNumber ?? serverUser?.phone ?? existing.phoneNumber ?? '',
    avatar: serverUser?.profilePicture ?? existing.avatar ?? '',
    // keep raw server payload in case other parts need it
    _raw: { ...(serverUser || {}) },
  } as any;

  // Copy through any other non-conflicting properties from serverUser
  for (const k of Object.keys(serverUser || {})) {
    if (!(k in merged)) merged[k] = serverUser[k];
  }

  try {
    sessionStorage.setItem('currentUser', JSON.stringify(merged));
  } catch (e) {
    // ignore storage errors
  }

  return merged;
}

export function clearSession() {
  try {
    sessionStorage.removeItem('currentUser');
    sessionStorage.removeItem('authToken');
    sessionStorage.removeItem('signupData');
    // Optionally clear other user-specific keys like notifications
    try {
      sessionStorage.removeItem('notifications');
    } catch (e) {}
  } catch (e) {}
}
