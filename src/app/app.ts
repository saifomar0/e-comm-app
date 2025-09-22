import { CartService } from './core/services/cart/cart-s.service';
import { Component, inject, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { FlowbiteService } from './core/services/flowbit/flowbit';
import { initFlowbite } from 'flowbite';
import { NavbarComponent } from "./layout/navbar/navbar.component";
import { FooterComponent } from "./layout/footer/footer.component";
import { NgxSpinnerModule } from "ngx-spinner";
 import { NgxSpinnerService } from "ngx-spinner";
@Component({
  selector: 'app-root',
  imports: [RouterOutlet, NavbarComponent, FooterComponent,  NgxSpinnerModule,
     ],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {
   
  private ngxSpinnerService:NgxSpinnerService=inject(NgxSpinnerService)
  private cartService:CartService=inject(CartService)
    constructor(private flowbiteService: FlowbiteService) {}

  ngOnInit(): void {
    this.flowbiteService.loadFlowbite((flowbite) => {
      initFlowbite();
    });
  
     setTimeout(() => {
      
      this.ngxSpinnerService.hide();
    }, 5000);
      this.cartService.getAllCart().subscribe();
  }


   
}
