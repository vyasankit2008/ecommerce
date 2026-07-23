import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
} from 'typeorm';

@Entity('orders')
export class Order {
  @PrimaryGeneratedColumn()
  id!: number;

  @Column()
  userId!: number;

  @Column()
  productId!: number;

  @Column()
  quantity!: number;

  @Column('decimal')
  totalAmount!: number;

  @Column({
    default: 'CREATED',
  })
  status!: string;

  @CreateDateColumn()
  createdAt!: Date;
}
