import { Injectable, ConflictException } from '@nestjs/common';

import { InjectRepository } from '@nestjs/typeorm';

import { Repository } from 'typeorm';

import { User } from './user.entity';

@Injectable()
export class UsersService {
  constructor(
    @InjectRepository(User)
    private repo: Repository<User>,
  ) {}

  async create(data: Partial<User>) {
    if (!data.email) {
      throw new Error('Email is required');
    }

    const existingUser = await this.findByEmail(data.email);

    if (existingUser) {
      throw new ConflictException('Email already registered');
    }

    const user = this.repo.create(data);

    return this.repo.save(user);
  }

  findByEmail(email: string) {
    return this.repo.findOne({
      where: {
        email,
      },
    });
  }

  findOne(id: number) {
    return this.repo.findOne({
      where: {
        id,
      },
    });
  }

  findAll() {
    return this.repo.find({
      select: {
        id: true,

        name: true,

        email: true,

        role: true,
      },
    });
  }

  async update(id: number, data: Partial<User>) {
    await this.repo.update(id, data);

    return this.findOne(id);
  }

  async remove(id: number) {
    await this.repo.delete(id);

    return {
      message: 'User deleted',
    };
  }
}
