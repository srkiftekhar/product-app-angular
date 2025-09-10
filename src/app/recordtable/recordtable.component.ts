import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { RecordTable } from '../models/recordTable.model';
import { RecordsService } from '../services/records.service';

@Component({
  selector: 'app-recordtable',
  templateUrl: './recordtable.component.html',
  styleUrls: ['./recordtable.component.css'],
})
export class RecordtableComponent implements OnInit {
  recordList!: RecordTable[];
  isInserting = false;
  insertForm!: FormGroup;

  editIndex: number | null = null;
  editRecord!: RecordTable;

  constructor(private recordService: RecordsService, private fb: FormBuilder) {}

  ngOnInit(): void {
    this.recordList = this.recordService.records;

    this.insertForm = this.fb.group({
      title: ['', Validators.required],
      category: ['', Validators.required],
      price: [0, Validators.required],
      stock: [0, Validators.required],
      brand: ['', Validators.required],
    });
  }

  addItem() {
    this.isInserting = true;
  }

  saveNew() {
    if (this.insertForm.valid) {
      const { title, category, price, stock, brand } = this.insertForm.value;
      this.recordService.CreateRecord(title, category, price, stock, brand);
      this.insertForm.reset();
      this.isInserting = false;
    }
  }

  onEdit(index: number) {
    this.editIndex = index;
    this.editRecord = { ...this.recordList[index] }; // clone object
  }

  onUpdate(index: number) {
    // override the old record with edited values
    this.recordList[index] = {
      ...this.editRecord,
      id: this.recordList[index].id,
    };
    this.editIndex = null;
  }

  onDelete(index: number) {
    this.recordList.splice(index, 1);
  }
}
