import { Injectable } from '@angular/core';
import { RecordTable } from '../models/recordTable.model';

@Injectable({
  providedIn: 'root',
})
export class RecordsService {
  records: RecordTable[] = [
    new RecordTable(1, 'Sona', 'heater', 4500, 35, 'Hawells'),
    new RecordTable(2, 'Tools', 'Hardware', 3385, 8, 'Micro'),
    new RecordTable(3, 'Cells', 'Mobile', 12000, 21, 'Samsung'),
  ];

  CreateRecord(
    title: string,
    category: string,
    price: number,
    stock: number,
    brand: string
  ) {
    let id = this.records.length + 1;
    let newRecord = new RecordTable(id, title, category, price, stock, brand);
    this.records.push(newRecord);
  }
}
