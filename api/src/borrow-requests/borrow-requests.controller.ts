import {
  Body,
  Controller,
  Get,
  Param,
  ParseIntPipe,
  Patch,
  Post,
  Req,
  UseGuards,
} from '@nestjs/common';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { RolesGuard } from '../auth/roles.guard';
import { Roles } from '../auth/roles.decorator';
import { BorrowRequestsService } from './borrow-requests.service';
import { CreateBorrowRequestDto } from './dto/create-borrow-request.dto';
import { UpdateBorrowRequestDto } from './dto/update-borrow-request.dto';

// no path here, because the patron and admin routes start differently
@Controller()
export class BorrowRequestsController {
  constructor(private service: BorrowRequestsService) {}

  // patron: send the reading list as borrow requests
  @UseGuards(JwtAuthGuard)
  @Post('borrow-requests')
  create(
    @Req() req: { user: { id: number } },
    @Body() dto: CreateBorrowRequestDto,
  ) {
    // the user id comes from the token, never from the request body
    return this.service.create(req.user.id, dto);
  }

  // librarian: see all requests
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles('LIBRARIAN')
  @Get('admin/borrow-requests')
  findAll() {
    return this.service.findAll();
  }

  // librarian: approve, reject, mark borrowed or returned
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles('LIBRARIAN')
  @Patch('admin/borrow-requests/:id')
  update(
    @Param('id', ParseIntPipe) id: number,
    @Body() dto: UpdateBorrowRequestDto,
  ) {
    return this.service.update(id, dto);
  }
}