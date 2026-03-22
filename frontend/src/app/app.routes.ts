import { Routes } from '@angular/router';
import { ProductsComponent } from './pages/products/products';
import { LoginComponent } from './pages/login/login';
import { HomeComponent } from './pages/home/home';
import { OrdersComponent } from './pages/orders/orders';
import { MyOrdersComponent } from './pages/my-orders/my-orders';
import { AdminProductsComponent } from './pages/admin-products/admin-products';
import { authGuard } from './auth-guard';

export const routes: Routes = [
  { path: '', component: HomeComponent },
  { path: 'products', component: ProductsComponent },
  { path: 'login', component: LoginComponent },
  { path: 'orders', component: OrdersComponent },
  { path: 'my-orders', component: MyOrdersComponent },
  { path: 'admin-products', component: AdminProductsComponent, canActivate: [authGuard] }
];
