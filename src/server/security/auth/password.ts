import argon2 from "argon2";

const ARGON_OPTIONS: Parameters<typeof argon2.hash>[1] = {
  type: argon2.argon2id,
  memoryCost: 19456,
  timeCost: 2,
  parallelism: 1,
};

export const hashPassword = async (plainPassword: string) => {
  return argon2.hash(plainPassword, ARGON_OPTIONS);
};

export const verifyPassword = async (hash: string, plainPassword: string) => {
  return argon2.verify(hash, plainPassword, ARGON_OPTIONS);
};
