import { PartialType } from "@nestjs/swagger";
import { CreateUserDto } from "src/auth/dtos/auth.dto";

export class UpdateUserDto extends PartialType(CreateUserDto) {}