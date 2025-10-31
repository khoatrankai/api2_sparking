import { Module } from '@nestjs/common';
import { DatabaseModule } from './database/database.module';
import { ConfigModule } from '@nestjs/config';
import { APP_FILTER } from '@nestjs/core';
import { ConflictExceptionFilter } from './common/filters/conflict-exception.filter';

import { UsersModule } from './modules/users/users.module';


@Module({
  providers: [
    {
      provide: APP_FILTER,
      useClass: ConflictExceptionFilter,
    },
  ],
  imports: [ ConfigModule.forRoot({
    envFilePath: '../.env',
    isGlobal: true, 
  }),
    DatabaseModule,UsersModule
  ]
})
export class AppModule {}
