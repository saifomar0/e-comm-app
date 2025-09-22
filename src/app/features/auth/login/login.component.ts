import { Component, inject, signal } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '../auth.service';
import { FormControl, FormGroup, Validators, ɵInternalFormsSharedModule, ReactiveFormsModule } from '@angular/forms';
 import { ToastrService } from 'ngx-toastr';

@Component({
  selector: 'app-login',
  imports: [ɵInternalFormsSharedModule, ReactiveFormsModule, RouterLink],
  templateUrl: './login.component.html',
  styleUrl: './login.component.scss'
})
export class LoginComponent {

  
  private router:Router=inject(Router)
    private auth:AuthService = inject(AuthService)
    private toastrService:ToastrService = inject(ToastrService)
    
    isloading =signal<boolean>(false)

    
  loginForm:FormGroup = new FormGroup({
      email:new FormControl(null,[Validators.required,Validators.email]),
      password:new FormControl(null,[Validators.required,Validators.pattern(/^[A-Z][a-z][0-9]{6}$/)]),
     } )


       loginSubmit()
  {
    if(this.loginForm.valid)
    {

      this.isloading.set(true)
     this.auth.loginapi(this.loginForm.value).subscribe({
      next:(res)=>{
         this.isloading.set(false)
        
        this.toastrService.success(res.message,'login message!')
         localStorage.setItem("userToken",res.token)
         this.auth.setuserData()
         this.router.navigate(['/home'])

      },
      error :(err)=>{
        this.toastrService.error(err.error.message,'login message!')

        this.isloading.set(false)
         
         
      },
     })
    }
    

  }


}
