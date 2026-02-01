import { ArgumentMetadata, BadRequestException, PipeTransform } from "@nestjs/common";


export class ParseMongoIdPipe implements PipeTransform<string, string> {
    transform(value: string, metadata: ArgumentMetadata): string {
        const isValid = /^[a-f\d]{24}$/i.test(value)
        if (!isValid) {
            throw new BadRequestException(`${value} is not valid mongo id`)
        }
        return value
    }
}