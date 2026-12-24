import { Prisma } from "../../generated/prisma/client";

const USER_EMAIL_UNIQUE_INDEX = "User_email_key";

export function isEmailConflict(error: unknown): boolean {
  if (!isUniqueConstraintError(error)) {
    return false;
  }

  const adapterError = error.meta?.driverAdapterError;

  if (!hasProperty(adapterError, "cause")) {
    return false;
  }

  const cause = adapterError.cause;

  if (!hasProperty(cause, "constraint")) {
    return false;
  }

  const constraint = cause.constraint;

  if (!hasProperty(constraint, "index")) {
    return false;
  }

  return constraint.index === USER_EMAIL_UNIQUE_INDEX;
}

const isPrismaKnownRequestError = (
  error: unknown,
): error is Prisma.PrismaClientKnownRequestError => {
  return error instanceof Prisma.PrismaClientKnownRequestError;
};

const isUniqueConstraintError = (
  error: unknown,
): error is Prisma.PrismaClientKnownRequestError => {
  return isPrismaKnownRequestError(error) && error.code === "P2002";
};

const hasProperty = <K extends string>(
  value: unknown,
  key: K,
): value is Record<K, unknown> => {
  return value !== null && typeof value === "object" && key in value;
};
