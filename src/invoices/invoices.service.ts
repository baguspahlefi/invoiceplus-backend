import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Invoice } from './invoice.entity';

@Injectable()
export class InvoicesService {
  constructor(
    @InjectRepository(Invoice)
    private repo: Repository<Invoice>,
  ) {}

  async findAll(): Promise<Invoice[]> {
    return this.repo.find();
  }

  async findOne(id: number): Promise<Invoice> {
    const inv = await this.repo.findOne({ where: { id } });
    if (!inv) throw new NotFoundException(`Invoice with id ${id} not found`);
    return inv;
  }

  async create(invoice: Partial<Invoice>): Promise<Invoice> {
    const inv = this.repo.create(invoice);
    return this.repo.save(inv);
  }

  async update(id: number, attrs: Partial<Invoice>): Promise<Invoice> {
    const inv = await this.findOne(id);
    Object.assign(inv, attrs);
    return this.repo.save(inv);
  }

  async remove(id: number): Promise<{ success: boolean }> {
    const result = await this.repo.delete(id);
    if (result.affected === 0) throw new NotFoundException(`Invoice with id ${id} not found`);
    return { success: true };
  }
}
