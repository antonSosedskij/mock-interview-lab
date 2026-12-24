import { Module, Provider } from "@nestjs/common";
import { HealthController } from "./health.controller";
import { AuthModule } from "./auth/auth.module";
import { APP_GUARD } from "@nestjs/core";
import { OriginGuard } from "./security/origin.guard";
import { APPLICATION_PROVIDERS, APPLLICATION_IMPORTS } from "./app.meta";

@Module({
  controllers: [HealthController],
  imports: APPLLICATION_IMPORTS,
  providers: APPLICATION_PROVIDERS
})
export class AppModule {}
