import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { AuthModule } from './routes/auth/auth.module';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Area } from './entities/area.entity';
import { Room } from './entities/room.entity';

@Module({
  imports: [AuthModule,
    TypeOrmModule.forRoot({
      type: 'mysql',
      host: '103.155.161.244',
      port: 3306,
      username: 'dbeaver_user',
      password: 'password123',
      database: 'booking_meeting_room_db',
      synchronize: true,
      logging: true,
      entities: [Area, Room],
      subscribers: [],
      poolSize: 10,
      connectorPackage: "mysql2"
    }),],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule { }
