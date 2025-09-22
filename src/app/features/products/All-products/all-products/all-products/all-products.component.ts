import { ProductsService } from './../../../../../core/services/products/products.service';
import { Component, ElementRef, inject, Input, signal, ViewChild, viewChild } from '@angular/core';
import { product } from '../../../../../core/interfaces/productsinterfa';
import { WishlistservService } from '../../../../../core/services/wishlist/wishlistserv.service';
import { RouterLink } from '@angular/router';
import { SlicePipe } from '@angular/common';
import { OurProductsComponent } from './dispProducts/our-products/our-products.component';
import { debounceTime, distinctUntilChanged, fromEvent, map } from 'rxjs';
import { SearchProductPipe } from '../../../../../core/pipe/search-product.pipe';

@Component({
  selector: 'app-all-products',
  imports: [RouterLink,SlicePipe,OurProductsComponent,SearchProductPipe],
  templateUrl: './all-products.component.html',
  styleUrl: './all-products.component.scss'
})
export class AllProductsComponent {

  private productsService:ProductsService=inject(ProductsService)
  
  @Input() products:product[]=[]
  
    favproducts: string[] = [];
    selectedPRODUCTS = signal<string[]>([]);
    allproducts=signal<product[]>([])

    private wishlistservService:WishlistservService=inject(WishlistservService)
    @ViewChild('productInput') productInput!:ElementRef
    
   ngOnInit( ):void
   {
     this.getAllproducts() 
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
 
 
  getAllproducts()
  {
    this.productsService.getAllproducts().subscribe({
      next:(res)=>
      {
        
          this.allproducts.set(res.data)
          
        
      },
      error:(err)=>
      {
        console.log(err)
      }
    })
  }
 

 
}
