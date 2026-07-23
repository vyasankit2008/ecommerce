import { Injectable, Inject } from '@nestjs/common';
import { ClientProxy } from '@nestjs/microservices';
import { firstValueFrom } from 'rxjs';

@Injectable()
export class ProductClient {
  constructor(
    @Inject('PRODUCT_SERVICE')
    private readonly client: ClientProxy,
  ) {}

  async getProduct(id: number) {
    return firstValueFrom(this.client.send('get_product', { id }));
  }
}
