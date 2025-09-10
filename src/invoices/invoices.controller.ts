import { Controller, Get, Post, Put, Delete, Param, Body } from '@nestjs/common';
import { InvoicesService } from './invoices.service';
import { Invoice } from './invoice.entity';

@Controller('api/invoices')
export class InvoicesController {
  constructor(private readonly invoicesService: InvoicesService) {}

  @Get()
  findAll(): Promise<Invoice[]> {
    return this.invoicesService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string): Promise<Invoice> {
    return this.invoicesService.findOne(+id);
  }

  @Post()
  create(@Body() invoice: Partial<Invoice>): Promise<Invoice> {
    return this.invoicesService.create(invoice);
  }

  @Put(':id')
  update(@Param('id') id: string, @Body() invoice: Partial<Invoice>): Promise<Invoice> {
    return this.invoicesService.update(+id, invoice);
  }

  @Delete(':id')
  remove(@Param('id') id: string): Promise<{ success: boolean }> {
    return this.invoicesService.remove(+id);
  }
}
