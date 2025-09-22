import { Routes } from '@angular/router';
import { RegisterComponent } from './features/auth/register/register.component';
import { LoginComponent } from './features/auth/login/login.component';
import { HomeComponent } from './features/products/home/home.component';
import { CartComponent } from './features/products/cart/cart.component';
import { BrandsComponent } from './features/products/brands/brands.component';
import { CategoriesComponent } from './features/products/categories/categories.component'; 
import { ProductDetailsComponent } from './features/products/product-details/product-details.component';
import { NotfoundComponent } from './layout/notfound/notfound.component';
import { authGuard } from './features/auth/gaurd/auth.guard';

import { OrderComponent } from './features/products/order/order/order.component';
import { AllordersComponent } from './features/products/order/allorders/allorders.component';
import { WishlistComponent } from './features/products/Wish-List/wishlist/wishlist.component';
import { ForgetpassComponent } from './features/auth/forgetpass/forgetpass/forgetpass.component';
import { EntercodeComponent } from './features/auth/forgetpass/enterCode/entercode/entercode.component';
import { NewPassComponent } from './features/auth/forgetpass/newPass/new-pass/new-pass.component';
import { AllProductsComponent } from './features/products/All-products/all-products/all-products/all-products.component';
 
 

export const routes: Routes = [
    {path:"",redirectTo:"home",pathMatch:"full"},
    {path:"register",component:RegisterComponent,title:"Register"},
    {path:"login",component:LoginComponent,title:"login"},
    {path:"forgetpass",component:ForgetpassComponent,title:"Forget-password"},
    {path:"entercode",component:EntercodeComponent,title:"Enter-Verify-Code"},
    {path:"new-pass",component:NewPassComponent,title:"New-password"},
    {path:"home",component:HomeComponent,title:"Home",canActivate:[authGuard]},
    {path:"cart",component:CartComponent,title:"Cart",canActivate:[authGuard]},
    {path:"wishList",component:WishlistComponent,title:"Wish-list",canActivate:[authGuard]},
    {path:"brands",component:BrandsComponent,title:"Brands",canActivate:[authGuard]},
    {path:"Products",component:AllProductsComponent,title:"Products",canActivate:[authGuard]},
    {path:"categories",component:CategoriesComponent,title:"Categories",canActivate:[authGuard]},
    {path:"product-details/:pId",component:ProductDetailsComponent,title:"products-details",canActivate:[authGuard]},
    {path:"order/:cartId",component:OrderComponent,title:"Request-order",canActivate:[authGuard]},
    {path:"allorders",component:AllordersComponent,title:"All-orders",canActivate:[authGuard]},
    {path:"**",component:NotfoundComponent,title:"Notfound"},
];
