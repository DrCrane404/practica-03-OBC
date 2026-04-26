import { Body, Controller, Post } from '@nestjs/common';
import { AuthService } from './auth.service';
import { CreatedUserDto } from './dto/create-user.dto';
import { ApiBadRequestResponse, ApiBody, ApiConflictResponse, ApiCreatedResponse, ApiOkResponse, ApiTags, ApiUnauthorizedResponse } from '@nestjs/swagger';
import { User } from './entities/user.entity';
import { ResponseTokenDto } from './dto/response-token.dto';

@ApiTags('auth')
@Controller('auth')
export class AuthController {
    constructor(private readonly service: AuthService){}

    @ApiBody({type:CreatedUserDto})
    @ApiCreatedResponse({type:User, description:"Cuando el registro esta completo"})
    @ApiBadRequestResponse({description:'Cuando falta un campo o el formato es incorrecto'})
    @ApiConflictResponse({description:'Correo inexistente'})
    @Post('register')
    register(@Body() CreatedUserDto:CreatedUserDto){
        return this.service.register(CreatedUserDto);
    }

    @ApiBody({type:CreatedUserDto})
    @ApiOkResponse({type:ResponseTokenDto, description:"Cuando el acceso es correcto"})
    @ApiUnauthorizedResponse({description:"Crenciales incorrectas"})
    @Post('login')
    login(@Body() CreatedUserDto:CreatedUserDto){
        return this.service.login(CreatedUserDto);
    }
}
