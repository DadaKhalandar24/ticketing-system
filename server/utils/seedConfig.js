export function buildSeedAdminConfig(env) {
  const name = env.SEED_ADMIN_NAME?.trim();
  const email = env.SEED_ADMIN_EMAIL?.trim().toLowerCase();
  const password = env.SEED_ADMIN_PASSWORD;

  if (!name || !email || !password) {
    throw new Error(
      'SEED_ADMIN_NAME, SEED_ADMIN_EMAIL and ' +
      'SEED_ADMIN_PASSWORD are required'
    );
  }

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    throw new Error('SEED_ADMIN_EMAIL must be valid');
  }

  if (password.length < 12) {
    throw new Error(
      'SEED_ADMIN_PASSWORD must contain at least 12 characters'
    );
  }

  return {
    name,
    email,
    password,
    role: 'admin'
  };
}
