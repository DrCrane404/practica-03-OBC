import { ApiProperty } from "@nestjs/swagger";

export class ResponseTokenDto{
    
    @ApiProperty({example: 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOjEsImlhdCI6MTc3NzE1MTk2NSwiZXhwIjoxNzc3MTUyMDI1fQ.uWOysaIbLig-KNnqKMLSrzfoqGfgsHjwvinHWxLGtb8'})
    access_token!:string;
}