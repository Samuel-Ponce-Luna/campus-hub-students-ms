import { Module } from "@nestjs/common";
import { ConfigModule, ConfigService } from "@nestjs/config";
import { TypeOrmModule } from "@nestjs/typeorm";
import { StudentsController } from "./students/students.controller";
import { StudentsService } from "./students/students.service";
import { Student } from "./students/entities/student.entity";

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
    }),
    TypeOrmModule.forRootAsync({
      imports: [ConfigModule],
      inject: [ConfigService],
      useFactory: (config: ConfigService) => ({
        type: "postgres",
        host: config.get<string>("DB_HOST", "localhost"),
        port: config.get<number>("DB_PORT", 5432),
        username: config.get<string>("DB_USER", "students_user"),
        password: config.get<string>("DB_PASSWORD", "students_password"),
        database: config.get<string>("DB_NAME", "students_db"),
        entities: [Student],
        synchronize: config.get<string>("DB_SYNCHRONIZE", "true") === "true",
        logging: config.get<string>("DB_LOGGING", "false") === "true",
        retryAttempts: 10,
        retryDelay: 3000,
      }),
    }),
    TypeOrmModule.forFeature([Student]),
  ],
  controllers: [StudentsController],
  providers: [StudentsService],
})
export class AppModule {}
