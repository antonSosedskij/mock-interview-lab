export const hash = async (password: string): Promise<string> => {
  return Bun.password.hash(password, {
    algorithm: "argon2id",
  });
};
