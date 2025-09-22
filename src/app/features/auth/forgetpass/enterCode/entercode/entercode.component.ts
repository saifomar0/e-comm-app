import { Router } from '@angular/router';
import { AuthService } from './../../../auth.service';
import { Component, inject, signal } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { ToastrService } from 'ngx-toastr';

@Component({
  selector: 'app-entercode',
  imports: [ReactiveFormsModule],
  templateUrl: './entercode.component.html',
  styleUrl: './entercode.component.scss'
})
export class EntercodeComponent {
 
  private authService:AuthService=inject(AuthService)
  private router:Router=inject(Router)
  private toastrService:ToastrService=inject(ToastrService)
  isloading =signal<boolean>(false)


  entercode:FormGroup=new FormGroup
  (
    {
      resetCode: new FormControl(null),
    }
  )

    
resetCode()
{
      this.isloading.set(true)
     this.authService.resetCode( this.entercode.value.resetCode  ).subscribe({
    next:(res)=>
    {
       this.isloading.set(false)
      this.router.navigate(['/new-pass'])
     this.toastrService.success('Correct Verification Code !','Forget-Pass Message!')
           
    },
    error:(err)=>
    {
       this.isloading.set(false)
       this.toastrService.error('Invalid Verification Code !','Forget-Pass Message!')
    }
  })
}




}


