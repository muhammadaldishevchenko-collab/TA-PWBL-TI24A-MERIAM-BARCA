import { compare, hash } from 'bcrypt';

const SALT_ROUNDS = 10; // makin besar makin aman tapi makin lambat

export function hashPassword(plain: string): Promise<string> {
  return hash(plain, SALT_ROUNDS);
}

export function comparePassword(
  plain: string,
  hashed: string,
): Promise<boolean> {
  return compare(plain, hashed);
}
