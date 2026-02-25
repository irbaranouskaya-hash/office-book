import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';

import { AppController } from './app.controller';
import { AppService } from './app.service';
import { OfficeModule } from './office/office.module';
import { CityModule } from './city/city.module';
import { RoomModule } from './room/room.module';
import { BookingModule } from './booking/booking.module';
import { UserModule } from './user/user.module';
import { DatabaseModule } from './database/database.module';

@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true }),
    OfficeModule,
    CityModule,
    RoomModule,
    BookingModule,
    UserModule,
    DatabaseModule,
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
