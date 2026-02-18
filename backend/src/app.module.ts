import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { GuestbookModule } from './guestbook/guestbook.module';

@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true }), // Loads your .env file
    GuestbookModule, // This connects your controller and service
  ],
  controllers: [], // You can even leave this empty!
  providers: [],
})
export class AppModule {}