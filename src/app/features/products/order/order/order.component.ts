import { ToastrService } from 'ngx-toastr';
import { Component, inject, signal } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { ActivatedRoute } from '@angular/router';
import { OrderService } from '../../../../core/services/order/order.service';


@Component({
  selector: 'app-order',
  imports: [ReactiveFormsModule],
  templateUrl: './order.component.html',
  styleUrl: './order.component.scss'
})
export class OrderComponent 
{

  private orderService:OrderService=inject(OrderService)
  private toastrService:ToastrService=inject(ToastrService)
  private activatedRoute:ActivatedRoute=inject(ActivatedRoute)
  cartId=signal<string|null>('')

  adressForm :FormGroup= new FormGroup({
    details:new FormControl(null),
    phone:new FormControl(null),
    city:new FormControl(null),
  })

  ngOnInit():void{
    this.activatedRoute.paramMap.subscribe((p)=>{
      this.cartId.set( p.get('cartId'))
    })
  }

  checkout(){
   
    this.orderService.checkoutSession(this.cartId(),this.adressForm.value).subscribe({
      next:(res)=>
      {
        this.toastrService.success('Success!','CheckOut Message!')
         
         window.location.href=res.session.url
      },
      error:(err)=>
      { 
         this.toastrService.error('Error happend!','CheckOut Message!')
        console.log(err)
      }
    })
  }
}
