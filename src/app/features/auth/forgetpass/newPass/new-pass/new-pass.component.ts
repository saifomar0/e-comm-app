import { Router } from '@angular/router';
import { AuthService } from './../../../auth.service';
import { Component, inject, signal } from '@angular/core';
import { AbstractControl, FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { ToastrService } from 'ngx-toastr';

@Component({
  selector: 'app-new-pass',
  imports: [ReactiveFormsModule],
  templateUrl: './new-pass.component.html',
  styleUrl: './new-pass.component.scss'
})
export class NewPassComponent 
{
  private authService:AuthService=inject(AuthService)
  private router:Router=inject(Router)
   private toastrService:ToastrService=inject(ToastrService)
  isloading =signal<boolean>(false)
 showPassword: boolean = false;
 showRePassword: boolean = false;
  
 
  new_pass:FormGroup=new FormGroup
  (
    {
      password:new FormControl(null,[Validators.required,Validators.pattern(/^[A-Z][a-z][0-9]{6}$/)]),
      rePassword:new FormControl(null,[Validators.required,Validators.pattern(/^[A-Z][a-z][0-9]{6}$/)]), 
    },this.checkPass
  )
 
 checkPass(x:AbstractControl)
 {
   if(x.get('password')?.value === x.get('rePassword')?.value)
  {
    return null
  }
  else  
  {
    return{'Not_Matched': true}
  }
 }

updatePass()
{
  
 if(this.new_pass.valid)
 {
    const email = localStorage.getItem("userEmail");
   this.isloading.set(true)
  this.authService.updatePass(email,this.new_pass.value.password).subscribe({
    next:(res)=>
    {
      this.isloading.set(false) 
      this.router.navigate(['/home'])
      this.toastrService.success('Password Changed Successfully!','Forget-Pass Message!')
    },
    error:(err)=>
    {
       this.isloading.set(false) 
       this.toastrService.success('Error happend while changing Password!','Forget-Pass Message!') 
    }
  })
 }

}



}
