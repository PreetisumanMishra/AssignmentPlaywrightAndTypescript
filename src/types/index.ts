export interface User {
  email: string;
  password: string;
}

export interface Product {
  searchProduct: string;
}

export interface Checkout {
  country: string;
  countryCode: string;
}

export interface TestData {
  validUser: User;
  invalidUser: User;
  products: Product;
  checkout: Checkout;
}

export interface OrderDetails {
  orderId: string;
  productName: string;
}
