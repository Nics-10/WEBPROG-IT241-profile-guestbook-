import { Controller, Get, Post, Body, Put, Param, Delete } from '@nestjs/common';
import { GuestbookService } from './guestbook/guestbook.service';

@Controller('guestbook')
export class GuestbookController {
  constructor(private readonly guestbookService: GuestbookService) {}

  @Post()
  create(@Body() createGuestbookDto: { name: string; message: string }) {
    return this.guestbookService.create(createGuestbookDto);
  }

  @Get()
  findAll() {
    return this.guestbookService.findAll();
  }

  // Note: We removed findOne because it's not in your service yet
  // If you need it later, we can add it to the service!

  @Put(':id')
  update(@Param('id') id: string, @Body() updateGuestbookDto: { message: string }) {
    // Removed the '+' because Supabase IDs are strings, not numbers
    return this.guestbookService.update(id, updateGuestbookDto);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    // Removed the '+' because Supabase IDs are strings
    return this.guestbookService.remove(id);
  }
}