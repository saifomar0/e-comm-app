import { Form, FormControl, FormGroup, Validators, ɵInternalFormsSharedModule, ReactiveFormsModule } from '@angular/forms';
import { AuthService } from './../../auth.service';
import { Component, inject, Input, signal } from '@angular/core';
import { Router } from '@angular/router';
import { ToastrService } from 'ngx-toastr';

Router
@Component({
  selector: 'app-forgetpass',
  imports: [ɵInternalFormsSharedModule, ReactiveFormsModule],
  templateUrl: './forgetpass.component.html',
  styleUrl: './forgetpass.component.scss'
})
export class ForgetpassComponent {
 errormsg  = signal<string>("")
 notlogged  = signal<boolean>(true)
 enteredCode  = signal<boolean>(false)
 enterdpass  = signal<boolean>(false)
     
private authService:AuthService=inject(AuthService)
private router:Router=inject(Router)
private toastrService:ToastrService=inject(ToastrService)
 
isloading =signal<boolean>(false)

  Forgetpass:FormGroup=new FormGroup({
     email:new FormControl(null,[Validators.required,Validators.email]),
     
  })


forgetSubmit( )
{
  if(this.Forgetpass.valid)
  {
      
      this.isloading.set(true)
      this.authService.forgetpass(this.Forgetpass.value.email).subscribe({
        next:(res)=>{
            this.isloading.set(false)
          localStorage.setItem("userEmail",this.Forgetpass.value.email)
          this.authService.setuserData()
           this.router.navigate(['/entercode'])
           this.toastrService.success('Verification Code sent Successfully!','Forget-Pass Message!') 
      },

          error:(err)=>
          {
            this.isloading.set(false)
            
              this.toastrService.error('Error!','Forget-Pass Message!')
           
          }

    })

  }
}




}
