import { Controller, Get } from "@nestjs/common";
import { ApiOkResponse, ApiOperation, ApiTags } from "@nestjs/swagger";

@ApiTags("health")
@Controller()
export class HealthController {
  @Get("health")
  @ApiOperation({ summary: "Check API health" })
  @ApiOkResponse({
    description: "API is running",
    schema: {
      type: "object",
      properties: { ok: { type: "boolean", example: true } },
      required: ["ok"],
    },
  })
  health() {
    return { ok: true };
  }
}
