import { Component } from '@angular/core';
import { CarouselModule, OwlOptions } from 'ngx-owl-carousel-o';

@Component({
  selector: 'app-main-slider',
  imports: [CarouselModule],
  templateUrl: './main-slider.component.html',
  styleUrl: './main-slider.component.scss'
})
export class MainSliderComponent {



  
   customOptions: OwlOptions = {
    loop: true,
    mouseDrag: true,
    touchDrag: true,
    pullDrag: false,
    dots: false,
     autoplay: true,
     autoplayTimeout: 3000,
      autoplayHoverPause: true, 
    navSpeed: 700,
    navText: ['', ''],
     items: 1,
    responsive: {
      0: {
        items: 1
      },
      400: {
        items: 1
      },
      740: {
        items: 1
      },
      940: {
        items: 1
      },
      1140: {
        items: 1
      },
    },
    nav: false
  }
 
 
    images = [
    {
      _id: '1',
      name: 'Shop Online',
      image: '/images/34d9aa618f832510ce7290b4f183484a-shop-online-slider-template.webp'
    },
    {
      _id: '2',
      name: 'Image 1',
      image: '/images/img1.avif'
    },
    {
      _id: '3',
      name: 'Image 2',
      image: '/images/img2.avif'
    },
    {
      _id: '4',
      name: 'Image 6',
      image: '/images/img6.avif'
    },
    {
      _id: '5',
      name: 'Image 7',
      image: '/images/img7.avif'
    }
  ];
}



