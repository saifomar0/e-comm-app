import { CategoriesService } from './../../../core/services/categories/categories.service';
import { Component, inject, signal } from '@angular/core';
import { ProductsSharedComponent } from "../../../shared/components/products-shared/products-shared.component";
import { MainSliderComponent } from "./main-slider/main-slider.component";
import { ProductsSliderComponent } from "./products-slider/products-slider.component";
import { ProductsService } from '../../../core/services/products/products.service';
import { product } from '../../../core/interfaces/productsinterfa';
import { PopBrandsComponent } from "../../../shared/components/pop-brands/pop-brands/pop-brands.component";
 ProductsService
@Component({
  selector: 'app-home',
  imports: [ProductsSharedComponent, MainSliderComponent, ProductsSliderComponent, PopBrandsComponent],
  templateUrl: './home.component.html',
  styleUrl: './home.component.scss'
})
export class HomeComponent {


  private  productsService:ProductsService=inject(ProductsService)
   

   allproducts=signal<product[]>([])
      private  categoriesService:CategoriesService=inject(CategoriesService)

    
   allCat=signal<any[]>([])

ngOnInit()
{
   this.getAllproducts() 
  this.getAllcat()
}

    getAllcat()
  {
    this.categoriesService.getAllCategories().subscribe({
      next:(res)=>
      {
        this.allCat.set(res.data)
        
      },
      error:(err)=>
      {
        console.log(err)
      }
    })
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
