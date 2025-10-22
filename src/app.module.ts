import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { AuthService } from './auth/auth.service';
import { AuthController } from './auth/auth.controller';
import { AuthModule } from './auth/auth.module';
import { UsersModule } from './users/users.module.js';



@Module({
  imports: [
    TypeOrmModule.forRoot({
      type: 'postgres',
      host: 'localhost',
      port: 5432,
      username: 'postgres',
      password: 'DiegoEsteban2006',
      database: 'semana 3', 
      autoLoadEntities: true,
      synchronize: true, 
    }),
    UsersModule,
    AuthModule
  ],
  providers: [AuthService],
  controllers: [AuthController],
})
export class AppModule {}
  