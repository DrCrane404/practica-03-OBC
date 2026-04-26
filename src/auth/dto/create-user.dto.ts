import { ApiProperty } from "@nestjs/swagger";
import { IsEmail, MinLength } from "class-validator";

export class CreatedUserDto{

    @ApiProperty({example: 'email@gmail.com'})
    @IsEmail()
    email!:string;

    @ApiProperty({example: 'loquesea123'})
    @MinLength(6)
    password!:string;
}