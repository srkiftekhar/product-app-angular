export class RecordTable {
  id!: number;
  title!: string;
  category!: string;
  price!: number;
  stock!: number;
  brand!: string;

  constructor(
    id: number,
    title: string,
    category: string,
    price: number,
    stock: number,
    brand: string
  ) {
    this.id = id;
    this.title = title;
    this.category = category;
    this.price = price;
    this.stock = stock;
    this.brand = brand;
  }
}
