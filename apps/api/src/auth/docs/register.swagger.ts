import { applyDecorators } from "@nestjs/common";
import {
  ApiBadRequestResponse,
  ApiConflictResponse,
  ApiCreatedResponse,
  ApiForbiddenResponse,
  ApiTooManyRequestsResponse,
} from "@nestjs/swagger";

export const registerBodyDocs = {
  schema: {
    type: "object",
    required: ["email", "password"],
    properties: {
      email: {
        type: "string",
        format: "email",
      },
      password: {
        type: "string",
        format: "password",
        minLength: 12,
      },
    },
  },
};

export function RegisterResponsesDocs() {
  return applyDecorators(
    ApiCreatedResponse({
      description: "Пользователь создан; cookie сессии установлена в ответе.",
      headers: {
        "Set-Cookie": {
          description: "Cookie сессии авторизации.",
          schema: { type: "string" },
        },
      },
      schema: {
        type: "object",
        required: ["id", "email", "createdAt"],
        properties: {
          id: { type: "string" },
          email: { type: "string", format: "email" },
          createdAt: { type: "string", format: "date-time" },
        },
      },
    }),
    ApiBadRequestResponse({ description: "Некорректные данные регистрации." }),
    ApiForbiddenResponse({ description: "Origin отсутствует или не разрешён." }),
    ApiConflictResponse({ description: "Не удалось зарегистрировать аккаунт." }),
    ApiTooManyRequestsResponse({ description: "Превышен лимит запросов." }),
  );
}
