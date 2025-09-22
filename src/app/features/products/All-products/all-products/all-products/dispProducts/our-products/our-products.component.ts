import { Component, inject, Input } from '@angular/core';
import { product } from '../../../../../../../core/interfaces/productsinterfa';
import { ToastrService } from 'ngx-toastr';
import { CartService } from '../../../../../../../core/services/cart/cart-s.service';
import { WishlistservService } from '../../../../../../../core/services/wishlist/wishlistserv.service';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-our-products',
  imports: [RouterLink],
  templateUrl: './our-products.component.html',
  styleUrl: './our-products.component.scss'
})
export class OurProductsComponent {
  
  @Input() oneproduct:product ={ } as product
  @Input() wishlist: string[] = [];

  private toastrService:ToastrService = inject(ToastrService)
  private cartService:CartService=inject(CartService)
  private wishlistservService:WishlistservService=inject(WishlistservService)
  
   
  isInWishlist(): boolean 
  {
  return this.wishlist.includes(this.oneproduct._id);
  }
 
ngOnInit()
{
  
}
toggleFavorite(prodId:string)
{
  
  if(this.isInWishlist())
  {
      this.wishlistservService.removewishlist(prodId).subscribe({
    next:(res)=>
      {
        
       this.toastrService.success(res.message,'Wish-List message!')   
      
         this.wishlist = this.wishlist.filter(id => id !== prodId);
        
         
    },
    error:(err)=>{
      console.log(err)
       this.toastrService.error(err.message,'Wish-List message!')
    }
  })
  }
  else {
    this.wishlistservService.addtoWishlist(prodId).subscribe({
      next: (res) => {
        this.toastrService.success(res.message, 'Wish-List message!');
       
        this.wishlist = [...this.wishlist, prodId];
      },
      error: (err) => {
        this.toastrService.error(err.message, 'Wish-List message!');
      }
    });
  }
    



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


}
