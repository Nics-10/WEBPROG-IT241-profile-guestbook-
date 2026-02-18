import { Injectable } from '@nestjs/common';
import { createClient, SupabaseClient } from '@supabase/supabase-js';

@Injectable()
export class GuestbookService {
  // The '!' tells TypeScript these will be defined in your .env file
  private supabase: SupabaseClient = createClient(
    process.env.SUPABASE_URL!,
    process.env.SUPABASE_KEY!
  );

  // Get all messages
  async findAll() {
    const { data, error } = await this.supabase
      .from('guestbook')
      .select('*')
      .order('created_at', { ascending: false });

    if (error) throw error;
    return data;
  }

  // Create a new message
  async create(createDto: { name: string; message: string }) {
    const { data, error } = await this.supabase
      .from('guestbook')
      .insert([createDto])
      .select();

    if (error) throw error;
    return data[0]; // Return the created object
  }

  // Update an existing message
  async update(id: string, updateDto: { message: string }) {
    const { data, error } = await this.supabase
      .from('guestbook')
      .update(updateDto)
      .eq('id', id)
      .select();

    if (error) throw error;
    return data[0];
  }

  // Delete a message
  async remove(id: string) {
    const { error } = await this.supabase
      .from('guestbook')
      .delete()
      .eq('id', id);

    if (error) throw error;
    return { deleted: true };
  }
}