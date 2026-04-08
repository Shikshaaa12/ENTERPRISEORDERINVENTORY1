import { Routes } from '@angular/router';
import { HomeComponent } from './pages/home/home';
import { ProductsComponent } from './pages/products/products';
import { ProductDetailsComponent } from './pages/product-details/product-details';
import { CartComponent } from './pages/cart/cart';
import { WishlistComponent } from './pages/wishlist/wishlist';
import { ProfileComponent } from './pages/profile/profile';
import { MyOrdersComponent } from './pages/my-orders/my-orders';
import { PaymentSuccessComponent } from './pages/payment-success/payment-success';
import { AdminLoginComponent } from './pages/admin-login/admin-login';
import { AdminDashboardComponent } from './pages/admin-dashboard/admin-dashboard';
import { UserLoginComponent } from './pages/user-login/user-login';
import { SignupComponent } from './modules/auth/signup/signup';
import { AuthService } from './services/auth.service';
import { ToastService } from './services/toast.service';
export const routes: Routes = [
  { path: '', redirectTo: 'home', pathMatch: 'full' },
  { path: 'home', component: HomeComponent },
  { path: 'products', component: ProductsComponent },
  { path: 'men', component: ProductsComponent },
  { path: 'women', component: ProductsComponent },
  { path: 'kids', component: ProductsComponent },
  { path: 'beauty', component: ProductsComponent },
  { path: 'electronics', component: ProductsComponent },
  { path: 'bag', component: CartComponent },
  { path: 'cart', component: CartComponent },
  { path: 'wishlist', component: WishlistComponent },
  { path: 'profile', component: ProfileComponent },
  { path: 'my-orders', component: MyOrdersComponent },
  { path: 'user-login', component: UserLoginComponent },
  { path: 'signup', component: SignupComponent },
  { path: 'payment-success', component: PaymentSuccessComponent },
  { path: 'admin-login', component: AdminLoginComponent },
  { path: 'admin-dashboard', component: AdminDashboardComponent },
   { path: 'product/:id', component:ProductDetailsComponent},

  { path: '**', redirectTo: 'home' }
];
 