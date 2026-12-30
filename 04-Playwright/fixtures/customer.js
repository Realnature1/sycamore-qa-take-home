import { randomUUID } from 'node:crypto';

export function createCustomer() {
  return {
     firstName: 'Felicity',
    lastName: 'Green',
    street: '22, Ikeja Street',
    city: 'Lagos',
    state: 'Lagos',
    zipCode: '18392',
    phone: '9025550146',
    ssn: '900123456',
    username: `qa${randomUUID().replaceAll('-', '').slice(0, 12)}`,
    password: 'DemoPass!234',
  };
}