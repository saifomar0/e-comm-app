import { Component, inject, signal } from '@angular/core';
import {AbstractControl, FormControl, FormGroup, ReactiveFormsModule ,Validators} from '@angular/forms'
import { AuthService } from '../auth.service';
import { Route, Router } from '@angular/router';
import { ToastrService } from 'ngx-toastr';
 

@Component({
  selector: 'app-register',
  imports: [ReactiveFormsModule],
  templateUrl: './register.component.html',
  styleUrl: './register.component.scss'
})
export class RegisterComponent {

  private router:Router=inject(Router)
  private toastrService:ToastrService=inject(ToastrService)
    private auth:AuthService = inject(AuthService)
    errormsg  = signal<string>("")
    isloding =signal<boolean>(false)

hamada(g:AbstractControl)
{
  if(g.get('password')?.value === g.get('rePassword')?.value)
  {
    return null
  }
  else  
  {
    return{'Not_Matched': true}
  }
}

  

  registerForm:FormGroup = new FormGroup({
    name:new FormControl(null,[Validators.required ,Validators.minLength(3),Validators.maxLength(20)]),
    email:new FormControl(null,[Validators.required,Validators.email]),
    password:new FormControl(null,[Validators.required,Validators.pattern(/^[A-Z][a-z][0-9]{6}$/)]),
    rePassword:new FormControl(null,[Validators.required,Validators.pattern(/^[A-Z][a-z][0-9]{6}$/)]),
    phone:new FormControl(null,[Validators.required,Validators.pattern(/^(01)[0125][0-9]{8}$/)]),
  },this.hamada )
  
  registerSubmit()
  {
    if(this.registerForm.valid)
    {
      this.isloding.set(true)
     this.auth.registerapi(this.registerForm.value).subscribe({
      next:(res)=>{
         this.isloding.set(false)
        
        this.toastrService.success('Registerd Successfully!','Register message!')
        if(res.message =="success")
        {
          this.router.navigate(['/login'])
        }
      },
      error :(err)=>{
         
         this.toastrService.error(err.error.message,'Register message!')
         this.isloding.set(false)
         this.errormsg.set(err.error.message)
      },
     })
    }
    

  }
 

}
