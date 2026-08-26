import { Injectable } from '@nestjs/common';
import { CreateCustomerDto } from 'src/customers/dtos/createCustomer.dto';

@Injectable()
export class CustomersService {
  private customers = [
    {
      id: 1,
      name: 'john',
      email: 'john@gmail   .com',
    },
    {
      id: 2,
      name: 'stephanie',
      email: 'steph@gmail.com',
    },
    {
      id: 3,
      name: 'sarah',
      email: 'sarah@gmail.com',
    },
  ];
  findAll() {
    return this.customers;
  }
  findCustomer(id: number) {
    return this.customers.find((user) => user.id === id);
  }
  addCustomer(user: CreateCustomerDto) {
    this.customers.push(user);
    return this.findCustomer(user.id);
  }
  getHello() {
    return {
      message: 'hello sexy',
    };
  }
}
