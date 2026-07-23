import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Order } from './order.entity';
import { ProductClient } from './product.client';

@Injectable()
export class OrderService {
  constructor(
    @InjectRepository(Order)
    private repo: Repository<Order>,
    private productClient: ProductClient,
  ) {}

  async create(dto, user) {
    const product = await this.productClient.getProduct(dto.productId);
    if (!product) throw new NotFoundException('Product not found');
    const order = this.repo.create({
      userId: user.id,
      productId: product.id,
      quantity: dto.quantity,
      totalAmount: Number(product.price) * dto.quantity,
    });

    return this.repo.save(order);
  }

  async findAll() {
    const orders = await this.repo.find();

    const result: any[] = [];

    for (const order of orders) {
      const product = await this.productClient.getProduct(order.productId);

      result.push({
        ...order,
        product,
      });
    }

    return result;
  }

  findOne(id: number) {
    return this.repo.findOne({
      where: {
        id,
      },
    });
  }

  async updateStatus(id, status) {
    await this.repo.update(id, {
      status,
    });
    return this.findOne(id);
  }

  async remove(id: number) {
    await this.repo.delete(id);

    return {
      message: 'Order deleted successfully',
    };
  }
}
