import { Module } from "@nestjs/common"
import { TypeOrmModule } from "@nestjs/typeorm"
import { UsersService } from "./users.service"
import { UsersController } from "./users.controller"
import { JwtModule } from '@nestjs/jwt';
import { User } from "src/database/entities/users/user.entity"
import { ConfigModule, ConfigService } from '@nestjs/config';
import { ParkingSyncInvoice } from "src/database/entities/users/parking_syncinvoice.entity";
@Module({
  imports: [
    TypeOrmModule.forFeature([User,ParkingSyncInvoice]),
    JwtModule.registerAsync({
      imports: [ConfigModule],
      inject: [ConfigService],
      useFactory: async (configService: ConfigService) => ({
        secret: configService.get<string>('JWT_ACCESS_TOKEN_SECRET'),
        signOptions: {
          expiresIn: configService.get<string>('JWT_ACCESS_TOKEN_EXPIRES_IN'),
        },
      }),
    }),
  ],
  controllers: [UsersController],
  providers: [UsersService],
  exports: [UsersService],
})
export class UsersModule {}
