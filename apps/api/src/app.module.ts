import { Module, Provider } from "@nestjs/common";
import { HealthController } from "./health.controller";
import { AuthModule } from "./auth/auth.module";
import { APP_GUARD } from "@nestjs/core";
import { OriginGuard } from "./security/origin.guard";

const APPLICATION_PROVIDERS: Provider[] = [
  {
    provide: APP_GUARD,
    useClass: OriginGuard
  }
];

@Module({
  controllers: [HealthController],
  imports: [AuthModule],
  providers: APPLICATION_PROVIDERS
})
export class AppModule {}
