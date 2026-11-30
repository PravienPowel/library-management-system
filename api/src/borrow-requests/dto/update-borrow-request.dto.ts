import { BorrowStatus } from '@prisma/client';
import { IsEnum } from 'class-validator';

// the librarian can only send a new status
// the fine is never accepted from the request, we work it out on the server
export class UpdateBorrowRequestDto {
  @IsEnum(BorrowStatus)
  status: BorrowStatus;
}