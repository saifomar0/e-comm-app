import { ToastrService } from 'ngx-toastr';
import { WishlistservService } from './../../../../core/services/wishlist/wishlistserv.service';
import { Component, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-wishlist',
  imports: [RouterLink],
  templateUrl: './wishlist.component.html',
  styleUrl: './wishlist.component.scss'
})
export class WishlistComponent {

private wishlistservService:WishlistservService=inject(WishlistservService)
   private toastrService:ToastrService = inject(ToastrService)
  allwishlist=signal<any[]>([])



  ngOnInit():void
  {
    this.displayallWishlist()
  }

  displayallWishlist()
  {
    return this.wishlistservService.getallwishlist().subscribe({
      next:(res)=>
      {
        
        this.allwishlist.set(res.data)
       
      },
      error:(err)=>
      {
        console.log(err)
      }
    })
  }


  removeitemwishlist(pId:string)
  {
    this.wishlistservService.removewishlist(pId).subscribe({
      next:(res)=>
      {
        this.toastrService.success(res.message,' Wish-List message!')
        this.displayallWishlist()
      },
      error:(err)=>
      {
          this.toastrService.error(err.message,' Wish-List message!')
      }
    })
  }

}
