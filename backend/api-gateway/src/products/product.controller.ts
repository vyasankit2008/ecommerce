import {
  Controller,
  Get,
  Post,
  Patch,
  Delete,
  Body,
  Param,
  Inject,
  UseGuards,
} from '@nestjs/common';

import { ClientProxy } from '@nestjs/microservices';
import { JwtGuard } from '../auth/guards/jwt.guard';
import { Roles } from '../auth/decorators/roles.decorator';

@Controller('products')
export class ProductController {
  constructor(
    @Inject('PRODUCT_SERVICE')
    private client: ClientProxy,
  ) {}

  @Get()
  getAll() {
    return this.client.send('get_products', {});
  }

  @Post()
  @UseGuards(JwtGuard)
  @Roles('ADMIN')
  create(@Body() dto) {
    return this.client.send('create_product', dto);
  }

  @Patch(':id')
  @UseGuards(JwtGuard)
  @Roles('ADMIN')
  update(@Param('id') id: number, @Body() dto) {
    return this.client.send('update_product', {
      id,
      ...dto,
    });
  }

  @Delete(':id')
  @UseGuards(JwtGuard)
  @Roles('ADMIN')
  delete(@Param('id') id: number) {
    return this.client.send('delete_product', {
      id: Number(id),
    });
  }
}
