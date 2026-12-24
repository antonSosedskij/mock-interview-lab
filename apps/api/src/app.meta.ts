import { APP_GUARD } from "@nestjs/core";
import { OriginGuard } from "./security/origin.guard";
import { Provider } from "@nestjs/common";
import { minutes, ThrottlerModule } from "@nestjs/throttler"
import { AuthModule } from "./auth/auth.module";

export const APPLICATION_PROVIDERS: Provider[] = [
  {
    provide: APP_GUARD,
    useClass: OriginGuard
  }
];

export const APPLLICATION_IMPORTS = [
    AuthModule,
    ThrottlerModule.forRoot([
    {
      ttl: minutes(15),
      limit: 5,
    },
  ]),
]