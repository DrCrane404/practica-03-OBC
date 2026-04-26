import { ApiProperty } from "@nestjs/swagger";
import { IsNotEmpty, IsNumber, IsOptional, IsString, IsStrongPassword, MaxLength, MinLength } from "class-validator";

export class CreateProductoDto {
        @ApiProperty({example: 'Celular'})
        @IsString()
        @IsNotEmpty()
        nombre!:string;
    
        
        @ApiProperty({example: '0000.00'})
        @IsNumber()
        precio!:number;
    
        
        @ApiProperty({example: '00'})
        @IsNumber()
        stock!: number;
        
        
        @ApiProperty({example: 'Marca del telefono, modelo, o breve descripcion'})
        @IsOptional()
        @IsString()
        @MaxLength(50)
        descripcion?:string;
}
