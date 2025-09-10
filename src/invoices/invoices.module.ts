import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { InvoicesController } from './invoices.controller';
import { InvoicesService } from './invoices.service';
import { Invoice } from './invoice.entity';

@Module({
  imports: [TypeOrmModule.forFeature([Invoice])], // ✅ wajib ada
  controllers: [InvoicesController],
  providers: [InvoicesService],
  exports: [InvoicesService], // kalau butuh dipakai modul lain
})
export class InvoicesModule {}
