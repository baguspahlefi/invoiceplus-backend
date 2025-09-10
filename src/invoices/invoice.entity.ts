import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn } from 'typeorm';

export type InvoiceStatus = 'draft' | 'sent' | 'paid' | 'cancelled';

@Entity()
export class Invoice {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  clientName: string;

  @Column({ nullable: true })
  description?: string;

  @Column('decimal', { precision: 12, scale: 2 })
  amount: number;

  @Column({
    type: 'enum',
    enum: ['draft', 'sent', 'paid', 'cancelled'],
    default: 'draft',
  })
  status: InvoiceStatus;

  @Column({ nullable: true })
  dueDate?: string;

  @CreateDateColumn()
  createdAt: Date;
}
