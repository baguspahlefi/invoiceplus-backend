import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { InvoicesModule } from './invoices/invoices.module';
import { Invoice } from './invoices/invoice.entity';

@Module({
  imports: [
    TypeOrmModule.forRoot({
      type: 'mysql',
      host: 'localhost',      // ✅ sesuaikan
      port: 3306,             // default MySQL
      username: 'root',       // ✅ sesuaikan
      password: '',           // ✅ sesuaikan
      database: 'invoiceplusdummy',// ✅ buat database manual di MySQL
      entities: [Invoice],
      synchronize: true,      // ❗ hanya untuk dev (auto create table)
    }),
    InvoicesModule,
  ],
})
export class AppModule {}
