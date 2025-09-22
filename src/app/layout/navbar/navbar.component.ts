import { CartService } from './../../core/services/cart/cart-s.service';
import { Component, inject, signal } from '@angular/core';
import { Router, RouterLink, RouterModule } from '@angular/router';
import { FlowbiteService } from '../../core/services/flowbit/flowbit';
import { initFlowbite } from 'flowbite';
import { AuthService } from '../../features/auth/auth.service';
 
  
 
@Component({
  selector: 'app-navbar',
  imports: [RouterLink,RouterModule],
  templateUrl: './navbar.component.html',
  styleUrl: './navbar.component.scss'
})
export class NavbarComponent {
constructor(private flowbiteService: FlowbiteService) {
  
}
islogin =signal<boolean>(false)
private auth :AuthService=inject(AuthService)
private router :Router=inject(Router)
  cartCount = signal<number>(0); 

 private cartService:CartService=inject(CartService)

checklogin()
{
  this.auth.userData.subscribe({
    next:( )=>
    {
      
      if(this.auth.userData.getValue() == null)
      {
        this.islogin.set(false)
      }
      else
      {
        this.islogin.set(true)
      }
        
    }
  })
}

  ngOnInit(): void {
    this.flowbiteService.loadFlowbite((flowbite) => {
      initFlowbite();
    });



this.checklogin()
 this.cartService.cartCount$.subscribe((count) => {
      this.cartCount.set(count);
    });

      
 
  }


  logout()
  {
   if( confirm("Are you sure to logout?"))
    {
       localStorage.removeItem("userToken");
      this.auth.userData.next(null)
      this.router.navigate(['/login'])
    }
    
   

  }





}
