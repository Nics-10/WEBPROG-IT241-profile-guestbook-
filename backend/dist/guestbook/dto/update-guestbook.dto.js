"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.UpdateGuestbookDto = void 0;
const mapped_types_1 = require("@nestjs/mapped-types");
const create_guestbook_dto_1 = require("./create-guestbook.dto");
class UpdateGuestbookDto extends (0, mapped_types_1.PartialType)(create_guestbook_dto_1.CreateGuestbookDto) {
}
exports.UpdateGuestbookDto = UpdateGuestbookDto;
//# sourceMappingURL=update-guestbook.dto.js.map