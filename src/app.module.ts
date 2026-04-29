import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ProductoModule } from './producto/producto.module';
import { AuthModule } from './auth/auth.module';
import { ConfigModule, ConfigService } from '@nestjs/config';

@Module({
  
  imports: [
      ConfigModule.forRoot({
  isGlobal:true,
  }),

    TypeOrmModule.forRootAsync({
      inject: [ConfigService],
      useFactory:(config:ConfigService) =>({
      type: 'mysql',
      url: config.get<string>('DATABASE_URL'),
      autoLoadEntities: true,
      synchronize: true,
      ssl: {rejectUnauthorized:false}
    })
    }), ProductoModule, AuthModule,
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
