import { Category } from './../../../../core/interfaces/productsinterfa';
import { Component, inject, Input, signal } from '@angular/core';
import { product } from '../../../../core/interfaces/productsinterfa';
import { CarouselModule, OwlOptions } from 'ngx-owl-carousel-o';
import { CategoriesService } from '../../../../core/services/categories/categories.service';
import { RouterLink, RouterModule } from '@angular/router';
 
 
@Component({
  selector: 'app-products-slider',
  imports: [CarouselModule,RouterLink,RouterModule],
  templateUrl: './products-slider.component.html',
  styleUrl: './products-slider.component.scss'
})
export class ProductsSliderComponent {
 
    @Input() category:Category[]=[]
    
 
   customOptions: OwlOptions = {
    loop: true,
    mouseDrag: true,
    touchDrag: true,
    pullDrag: false,
    dots: false,
     autoplay: true,
     autoplayTimeout: 2600,
      autoplayHoverPause: true, 
    navSpeed: 700,
    navText: ['', ''],
    responsive: {
      0: {
        items: 1
      },
      400: {
        items: 2
      },
      740: {
        items: 3
      },
      940: {
        items: 6
      },
      1140: {
        items: 8
      },
    },
    nav: false
  }

}
