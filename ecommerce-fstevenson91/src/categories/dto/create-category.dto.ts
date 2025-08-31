import { ApiProperty } from "@nestjs/swagger";
import { IsNotEmpty, IsOptional, IsString } from "class-validator";

export class CreateCategoryDto {
    @ApiProperty({
        description: 'Nombre de la categoría',
        example: 'Electrónica',
    })
    @IsString()
    @IsNotEmpty()
    name: string;


    @ApiProperty({
        description: 'Descripción de la categoría',
        example: 'Productos electrónicos y gadgets',
        required: false,
    })
    @IsString()
    @IsOptional()
    description?: string;
}
