import { Controller } from '@nestjs/common';
import { MessagePattern, Payload } from '@nestjs/microservices';
import { ProductService } from './product.service';

@Controller()
export class ProductController {
  constructor(private service: ProductService) {}

  @MessagePattern('create_product')
  create(@Payload() data) {
    return this.service.create(data);
  }

  @MessagePattern('get_products')
  findAll() {
    return this.service.findAll();
  }

  @MessagePattern('get_product')
  findOne(@Payload() data: { id: number }) {
    return this.service.findOne(data.id);
  }

  @MessagePattern('update_product')
  update(@Payload() data) {
    const { id, ...updateData } = data;
    return this.service.update(id, updateData);
  }

  @MessagePattern('delete_product')
  delete(@Payload() data: { id: number }) {
    return this.service.remove(data.id);
  }
}
