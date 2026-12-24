import {
  Body,
  Controller,
  NotImplementedException,
  Post,
  Res,
} from "@nestjs/common";
import { RegisterValidationPipe } from "./pipes/register-validation.pipe";
import { type Register } from "@mil/shared";
import { ApiBody } from "@nestjs/swagger";
import { AuthService } from "./services/auth.service";
import { registerBodyDocs } from "./docs/register.swagger";
import type { Response } from "express";

@Controller("auth")
export class AuthController {
  constructor(private authService: AuthService) {}

  @Post("register")
  @ApiBody(registerBodyDocs)
  async register(
    @Body(RegisterValidationPipe) payload: Register,
    @Res({ passthrough: true }) response: Response,
  ) {
    const { user, token, expiresAt } = await this.authService.register(payload);

    response.cookie("mil_session", token, {
        httpOnly: true,
        sameSite: "lax",
        secure: process.env.NODE_ENV !== "development",
        expires: expiresAt,
        path: "/api"
    })

    return user;
  }
}
