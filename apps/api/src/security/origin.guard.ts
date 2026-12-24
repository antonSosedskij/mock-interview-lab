import { CanActivate, ExecutionContext, Injectable } from "@nestjs/common";
import { type Request } from "express";

const SAFE_METHODS = new Set(["GET", "HEAD", "OPTIONS"]);
const DEVELOPMENT_ORIGINS = [
  "http://localhost:5173",
  "http://localhost:3000",
];

function getAllowedOrigins(): string[] {
  if (process.env.NODE_ENV === "development") {
    return DEVELOPMENT_ORIGINS;
  }

  return (process.env.TRUSTED_ORIGINS ?? "")
    .split(",")
    .map((origin) => origin.trim())
    .filter(Boolean);
}

@Injectable()
export class OriginGuard implements CanActivate {
  private readonly allowedOrigins = getAllowedOrigins();

  canActivate(context: ExecutionContext) {
    const request = context.switchToHttp().getRequest<Request>();

    if (SAFE_METHODS.has(request.method)) {
      return true;
    }

    const origin = request.get("origin");

    if (!origin || origin === "null") {
      return false;
    }

    return this.allowedOrigins.includes(origin);
  }
}
