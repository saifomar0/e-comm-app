import { ToastrService } from 'ngx-toastr';
import { CartService } from './../../../core/services/cart/cart-s.service';
import { Component, effect, inject, signal } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { ProductsService } from '../../../core/services/products/products.service';
import { product } from '../../../core/interfaces/productsinterfa';
import { WishlistservService } from '../../../core/services/wishlist/wishlistserv.service';
import { SlicePipe } from '@angular/common';
 
@Component({
  selector: 'app-product-details',
  imports: [RouterLink,SlicePipe],
  templateUrl: './product-details.component.html',
  styleUrl: './product-details.component.scss'
})
export class ProductDetailsComponent {
  private  activatedRoute:ActivatedRoute=inject(ActivatedRoute)
  private  productsService:ProductsService=inject(ProductsService)
  private  cartService:CartService=inject(CartService)
  private toastrService:ToastrService = inject(ToastrService)
  product=signal<product>({}as product)
  pId=signal<string|null>(null)
  someproducts=signal<product[]>([])


  constructor()
  {
    effect(()=>
    {
       
         this.productsService.getSpecProducts(this.pId()).subscribe({
        next:(res)=>{
          this.product.set(res.data)
          console.log(this.product)
        },
        error:(err)=>{
          console.log(err)
        }
       })
    })
  }


// week 8 sesstion2  pt 12
  ngOnInit():void
  {
    this.activatedRoute.paramMap.subscribe(
      {
      next:(p)=>{
       this.pId.set( p.get('pId')!)
 
      },
      error:()=>{

      }
    })

    this.getAllproducts()
  }

  addcard(pId:string)
  {
     
     this.cartService.addtocart(pId).subscribe({
      next:(res)=>
      {
         this.toastrService.success(res.message,'cart message!')
        
        this.cartService.setCartCount(res.numOfCartItems);
        
          
      },
      error:(err)=>
      {
           console.log(err)
            this.toastrService.error(err.error.message,'login message!')
      }
     })

  }

  
  getAllproducts()
  {
    this.productsService.getAllproducts().subscribe({
      next:(res)=>
      {
          this.someproducts.set(res.data)
          
          
      },
      error:(err)=>
      {
        console.log(err)
      }
    })
  }


}


