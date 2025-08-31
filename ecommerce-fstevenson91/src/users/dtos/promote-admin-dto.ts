import { IsBoolean, IsNotEmpty } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class PromoteAdminDto {
  @ApiProperty({ example: true, description: 'Indica si el usuario es administrador' })
  @IsNotEmpty()
  @IsBoolean()
  isAdmin: boolean;
}
