export declare class GuestbookService {
    private supabase;
    findAll(): Promise<any[]>;
    create(createDto: {
        name: string;
        message: string;
    }): Promise<any>;
    update(id: string, updateDto: {
        message: string;
    }): Promise<any>;
    remove(id: string): Promise<{
        deleted: boolean;
    }>;
}
