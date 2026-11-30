import { Injectable, NotFoundException } from '@nestjs/common';
import { BorrowStatus, Prisma } from '@prisma/client';
import { PrismaService } from '../prisma/prisma.service';
import { calculateFine } from './fine-calculator';
import { CreateBorrowRequestDto } from './dto/create-borrow-request.dto';
import { UpdateBorrowRequestDto } from './dto/update-borrow-request.dto';

@Injectable()
export class BorrowRequestsService {
  constructor(private prisma: PrismaService) {}

  // make one borrow request per book in the reading list
  async create(userId: number, dto: CreateBorrowRequestDto) {
    const books = await this.prisma.book.findMany({
      where: { id: { in: dto.bookIds } },
    });

    // every id must match a real book
    const uniqueIds = new Set(dto.bookIds);
    if (books.length !== uniqueIds.size) {
      throw new NotFoundException('One or more books were not found');
    }

    // copy the title and author onto the request (a snapshot)
    // $transaction means either all requests save, or none do
    return this.prisma.$transaction(
      books.map((book) =>
        this.prisma.borrowRequest.create({
          data: {
            userId,
            bookId: book.id,
            bookTitle: book.title,
            bookAuthor: book.author,
          },
        }),
      ),
    );
  }

  // librarian: list every request, newest first
  findAll() {
    return this.prisma.borrowRequest.findMany({
      orderBy: { requestDate: 'desc' },
      include: { user: { select: { id: true, email: true } } },
    });
  }

  // librarian: change the status of a request
  async update(id: number, dto: UpdateBorrowRequestDto) {
    const request = await this.prisma.borrowRequest.findUnique({
      where: { id },
    });
    if (!request) {
      throw new NotFoundException('Borrow request not found');
    }

    const data: Prisma.BorrowRequestUpdateInput = { status: dto.status };

    // when a book goes out, it is due back in 14 days
    if (dto.status === BorrowStatus.BORROWED && !request.dueDate) {
      const due = new Date();
      due.setDate(due.getDate() + 14);
      data.dueDate = due;
    }

    // when a book comes back, work out the fine here on the server
    if (dto.status === BorrowStatus.RETURNED) {
      const returnDate = new Date();
      data.returnDate = returnDate;
      data.fineAmount = request.dueDate
        ? calculateFine(request.dueDate, returnDate)
        : 0;
    }

    return this.prisma.borrowRequest.update({ where: { id }, data });
  }
}