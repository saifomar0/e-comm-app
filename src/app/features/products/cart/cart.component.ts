import { error } from 'node:console';
import { CartService } from './../../../core/services/cart/cart-s.service';
import { Component, inject, signal } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { ToastrService } from 'ngx-toastr';

@Component({
  selector: 'app-cart',
  imports: [RouterLink],
  templateUrl: './cart.component.html',
  styleUrl: './cart.component.scss'
})
export class CartComponent {

  private cartService:CartService=inject(CartService)
   private toastrService:ToastrService = inject(ToastrService)
  private router:Router=inject(Router)
  allCartProducts=signal<any[]>([ ])
  totalPrice=signal<number>(0)
  CartId=signal<string>("")
  

  ngOnInit():void
  {
    
      this.displayAllcart()
  }

  displayAllcart()
  {
    this.cartService.getAllCart().subscribe({
      next:(res)=>
      {
        this.allCartProducts.set(res.data.products)
        this.totalPrice.set(res.data.totalCartPrice)
         
          this.CartId.set(res.cartId)
          
         this.cartService.setCartCount(res.data.products.length);
      },
      error:(err)=>
      {
         console.log(err)
      }
    })
  }


  removeItem(pId:string)
  {
    this.cartService.removeItem(pId).subscribe({
      next:(res)=>
      {
       
        this.toastrService.success("Item Removed successfuly ",'Cart message!')
        this.displayAllcart()
       
        
      },
      error:(err)=>
      {
        this.toastrService.error("Error while removing",'Cart message!')
         console.log(err);
      }
      
    })

  }


  update(pId:string,pCount:number)
  {

    if(pCount===0)
    {
       this.removeItem(pId )
    }
    else
    {
       
      this.cartService.updateCart(pId,pCount).subscribe({
        next:(res)=>
        {
          
           this.toastrService.success("Count updated successfuly ",'Cart message!')
          this.displayAllcart()
        },
        error:(err)=>{
           this.toastrService.error("Error while Updating the count",'Cart message!')
        }
      })
    }
      
  }

  clearcart()
  {
    this.cartService.removeALL_ITEMS().subscribe({
      next:(res)=>
      {
        
         this.toastrService.success("Cart Cleard successfuly ",'Cart message!')
          this.displayAllcart()
      },
      error:(err)=>
      {
         this.toastrService.error("Error while clearing the cart",'Cart message!')
      }
    })
    
  }



  reqorder()
  {
    this.router.navigate(['/order',this.CartId()])
  }

}
