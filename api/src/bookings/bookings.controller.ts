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
import { BookingsService } from './bookings.service';
import { CreateBookingDto } from './dto/create-booking.dto';

@Controller()
export class BookingsController {
  constructor(private service: BookingsService) {}

  // patron: book a study space
  @UseGuards(JwtAuthGuard)
  @Post('bookings')
  create(
    @Req() req: { user: { id: number } },
    @Body() dto: CreateBookingDto,
  ) {
    // the user id comes from the token, never from the request body
    return this.service.create(req.user.id, dto);
  }

  // librarian: see all bookings
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles('LIBRARIAN')
  @Get('admin/bookings')
  findAll() {
    return this.service.findAll();
  }

  // librarian: cancel a booking
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles('LIBRARIAN')
  @Patch('admin/bookings/:id/cancel')
  cancel(@Param('id', ParseIntPipe) id: number) {
    return this.service.cancel(id);
  }
}