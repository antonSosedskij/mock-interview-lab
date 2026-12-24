import { type Register } from "@mil/shared";
import { ConflictException, Injectable } from "@nestjs/common";
import { hash } from "../helpers/password-hash";
import { createSessionToken } from "../helpers/create-session-token";
import { prisma } from "../../db";
import { isEmailConflict } from "../helpers/is-email-conflict";

@Injectable()
export class AuthService {
  async register(payload: Register) {
    const { password, email } = payload;
    const passwordHash = await hash(password);
    const { expiresAt, token, tokenHash } = createSessionToken();

    try {
      const user = await prisma.user.create({
        data: {
          email: email,
          passwordHash: passwordHash,
          authSessions: {
            create: {
              tokenHash: tokenHash,
              expiresAt: expiresAt,
            },
          },
        },
        select: {
          id: true,
          email: true,
          createdAt: true,
        },
      });

      return { user, token, expiresAt };
    } catch (error: unknown) {
      if (isEmailConflict(error)) {
        throw new ConflictException("Не удалось зарегистрировать аккаунт");
      }

      throw error;
    }
  }
}
