import { Controller } from '@nestjs/common';
import { MessagePattern, Payload } from '@nestjs/microservices';
import { OrderService } from './order.service';

@Controller()
export class OrderController {
  constructor(private service: OrderService) {}

  @MessagePattern('create_order')
  create(data) {
    return this.service.create(data.dto, data.user);
  }

  @MessagePattern('get_orders')
  findAll() {
    return this.service.findAll();
  }

  @MessagePattern('get_order')
  findOne(id: number) {
    return this.service.findOne(id);
  }

  @MessagePattern('update_order_status')
  updateStatus(data) {
    return this.service.updateStatus(data.id, data.status);
  }

  @MessagePattern('delete_order')
  remove(id: number) {
    return this.service.remove(id);
  }
}
