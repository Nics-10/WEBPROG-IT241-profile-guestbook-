import { Controller, Get, Post, Body, Put, Param, Delete } from '@nestjs/common';
import { GuestbookService } from './guestbook.service';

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

  // We removed findOne because it's not in our Service right now
  
  @Put(':id')
  update(@Param('id') id: string, @Body() updateGuestbookDto: { message: string }) {
    // We removed the '+' because Supabase uses string IDs (UUIDs)
    return this.guestbookService.update(id, updateGuestbookDto);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    // We removed the '+' because Supabase uses string IDs
    return this.guestbookService.remove(id);
  }
}