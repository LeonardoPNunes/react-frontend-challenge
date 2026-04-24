import { describe, expect, it } from 'vitest';

import { loginSchema } from '@/features/auth/model/auth-schema';

describe('loginSchema', () => {
  it('accepts a valid payload', () => {
    const result = loginSchema.safeParse({
      email: 'reader@libris.dev',
      password: '1234567',
    });

    expect(result.success).toBe(true);
  });

  it('rejects invalid email and short password', () => {
    const result = loginSchema.safeParse({
      email: 'reader',
      password: '123',
    });

    expect(result.success).toBe(false);
  });
});
