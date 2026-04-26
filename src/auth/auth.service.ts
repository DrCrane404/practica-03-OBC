import { Injectable, UnauthorizedException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { User } from './entities/user.entity';
import { Repository } from 'typeorm';
import { JwtService } from '@nestjs/jwt';
import { CreatedUserDto } from './dto/create-user.dto';
import * as bcrypt from 'bcrypt';

@Injectable()
export class AuthService {
    constructor (@InjectRepository(User) private repo: Repository<User>, private jwtService:JwtService){}

    async register(CreateUserDto:CreatedUserDto){
        const hashed = await bcrypt.hash(CreateUserDto.password, 10);

        const user = this.repo.create({
            email:CreateUserDto.email,
            password: hashed,
        });
        const saved = await this.repo.save(user);

        return{
            id:saved.id,
            email:saved.email
        };
    }

    async login(CreatedUserDto:CreatedUserDto){
        const user = await this.repo.findOneBy({email:CreatedUserDto.email});

        if(!user) throw new UnauthorizedException();

        const valid= await bcrypt.compare(CreatedUserDto.password, user.password);

        if(!valid) throw new UnauthorizedException();

        return{
            access_token: this.jwtService.sign({sub:user.id})
        }
    }
}
