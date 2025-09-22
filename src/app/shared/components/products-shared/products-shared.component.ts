import { Component, inject, Input, signal } from '@angular/core';
import { product } from '../../../core/interfaces/productsinterfa';
import { CardComponent } from '../card/card.component';
import { WishlistservService } from '../../../core/services/wishlist/wishlistserv.service';
import { SlicePipe } from '@angular/common';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-products-shared',
  imports: [CardComponent, SlicePipe,RouterLink],
  templateUrl: './products-shared.component.html',
  styleUrl: './products-shared.component.scss'
})
export class ProductsSharedComponent {

  @Input() products:product[]=[]
  
    favproducts: string[] = [];
    selectedPRODUCTS = signal<string[]>([]);

    private wishlistservService:WishlistservService=inject(WishlistservService)
    
   ngOnInit( ):void
   {
    this.loadWishlistFromAPI(); 
  
   } 
   loadWishlistFromAPI() {
     this.wishlistservService.getallwishlist().subscribe({
    next: (res) => {
      const ids = res.data.map((prod: any) => prod._id);
      this.selectedPRODUCTS.set(ids);
       
       
      
     
    },
    error: (err) => {
      console.log(err);
    }
  });
}

  
 

}
