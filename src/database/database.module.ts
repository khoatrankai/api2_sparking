import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ConfigService, ConfigModule } from '@nestjs/config';
import { createConnection } from 'mysql2/promise';
import { User } from './entities/users/user.entity';
import { ParkingSyncInvoice } from './entities/users/parking_syncinvoice.entity';


@Module({
  imports: [
    ConfigModule.forRoot(),
    TypeOrmModule.forRootAsync({
      imports: [ConfigModule],
      inject: [ConfigService],
      useFactory: async (configService: ConfigService) => {
        const connection = await createConnection({
          host: configService.get<string>('DB_HOST'),
          user: configService.get<string>('DB_USER'),
          password: configService.get<string>('DB_PASSWORD'),
        });
        await connection.query(
          `CREATE DATABASE IF NOT EXISTS ${configService.get<string>('DB_NAME')}`,
        );
        await connection.end();
        // const dbName = configService.get<string>('DB_DATABASE');

        // // Tạo kết nối tạm để tạo database nếu chưa tồn tại
        // const tempConnection = await mssql.connect({
        //   user: configService.get<string>('DB_USER'),
        //   password: configService.get<string>('DB_PASSWORD'),
        //   server: configService.get<string>('DB_HOST'),
        //   port: parseInt(configService.get<string>('DB_PORT') ?? '1433', 10),
        //   database: 'master', // Kết nối vào master để tạo DB
        //   options: {
        //     encrypt: false,
        //     trustServerCertificate: true,
        //   },
        // });

        // await tempConnection.request().query(`IF NOT EXISTS (SELECT * FROM sys.databases WHERE name = '${dbName}') CREATE DATABASE [${dbName}]`);
        // await tempConnection.close();

        // Cấu hình kết nối thật sự đến DB chính
        return {
          // type: 'mysql',
          // host: configService.get<string>('DB_HOST', 'localhost'),
          // port: parseInt(configService.get<string>('DB_PORT') ?? '1433', 10),
          // username: configService.get<string>('DB_USER'),
          // password: configService.get<string>('DB_PASSWORD'),
          // database: dbName,
          type: 'mysql',
          connectTimeout: 15000,
          host: configService.get<string>('DB_HOST'),
          port: configService.get<number>('DB_PORT'),
          username: configService.get<string>('DB_USER'),
          password: configService.get<string>('DB_PASSWORD'),
          database: configService.get<string>('DB_NAME'),
          entities: [
            User,ParkingSyncInvoice
          ],
          synchronize: true,
          dropSchema:true,
          options: {
            encrypt: false,
            trustServerCertificate: true,
          },
        };
      },
    }),
  ],
})
export class DatabaseModule {}
