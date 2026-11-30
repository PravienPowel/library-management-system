import { ArrayNotEmpty, IsArray, IsInt } from 'class-validator';

// the reading list: one or more book ids
export class CreateBorrowRequestDto {
  @IsArray()
  @ArrayNotEmpty()
  @IsInt({ each: true })
  bookIds: number[];
}