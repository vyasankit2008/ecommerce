import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Product } from './product.entity';
import { CreateProductDto } from './dto/create-product.dto';

@Injectable()
export class ProductService {
  constructor(
    @InjectRepository(Product)
    private repo: Repository<Product>,
  ) {}

  create(data: CreateProductDto) {
    return this.repo.save(data);
  }

  findAll() {
    return this.repo.find();
  }

  findOne(id: number) {
    return this.repo.findOne({
      where: {
        id,
      },
    });
  }

  async update(id: number, data: any) {
    await this.repo.update(id, data);
    return this.findOne(id);
  }

  async remove(id: number) {
    if (!id) {
      throw new Error('Product id missing');
    }

    await this.repo.delete(id);

    return {
      message: 'Product deleted',
    };
  }
}
