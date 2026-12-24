import { ArgumentMetadata, BadRequestException, Injectable, PipeTransform } from "@nestjs/common";
import { Register, RegisterSchema } from "@mil/shared";

@Injectable()
export class RegisterValidationPipe implements PipeTransform {
    transform(value: unknown): Register {
        const parsedValue = RegisterSchema.safeParse(value);

        if  (!parsedValue.success) {
            throw new BadRequestException('Некорректные данные регистрации')
        }

        return parsedValue.data;
    }
}