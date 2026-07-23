import {
  Controller,
  Post,
  Get,
  Patch,
  Delete,
  Param,
  Body,
  Req,
  Inject,
  UseGuards,
} from '@nestjs/common';

import { ClientProxy } from '@nestjs/microservices';
import { JwtGuard } from '../auth/guards/jwt.guard';

@Controller('orders')
export class OrderController {
  constructor(
    @Inject('ORDER_SERVICE')
    private client: ClientProxy,
  ) {}

  @Post()
  @UseGuards(JwtGuard)
  create(@Body() dto, @Req() req) {
    return this.client.send('create_order', {
      dto,
      user: req.user,
    });
  }

  @Get()
  @UseGuards(JwtGuard)
  findAll(@Req() req) {
    return this.client.send('get_orders', req.user);
  }

  @Get(':id')
  @UseGuards(JwtGuard)
  findOne(@Param('id') id: number) {
    return this.client.send('get_order', Number(id));
  }

  @Patch(':id/status')
  @UseGuards(JwtGuard)
  updateStatus(@Param('id') id: number, @Body() body: { status: string }) {
    return this.client.send('update_order_status', {
      id: Number(id),
      status: body.status,
    });
  }

  @Delete(':id')
  @UseGuards(JwtGuard)
  remove(@Param('id') id: number) {
    return this.client.send('delete_order', Number(id));
  }
}
