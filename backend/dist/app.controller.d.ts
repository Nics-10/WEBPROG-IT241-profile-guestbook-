import { GuestbookService } from './guestbook/guestbook.service';
export declare class GuestbookController {
    private readonly guestbookService;
    constructor(guestbookService: GuestbookService);
    create(createGuestbookDto: {
        name: string;
        message: string;
    }): Promise<any>;
    findAll(): Promise<any[]>;
    update(id: string, updateGuestbookDto: {
        message: string;
    }): Promise<any>;
    remove(id: string): Promise<{
        deleted: boolean;
    }>;
}
