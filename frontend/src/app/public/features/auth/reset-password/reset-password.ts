import { CommonModule } from '@angular/common';
import { Component, inject } from '@angular/core';
import { AbstractControl, FormBuilder, ReactiveFormsModule, ValidatorFn, Validators } from '@angular/forms';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import { Auth } from '../../../../core/services/auth';

function matchPassword(): ValidatorFn {
  return (control: AbstractControl)=> {
    const password = control.get('password')?.value;
    const confirmPassword = control.get('confirmPassword')?.value;

    if (password === confirmPassword) {
      return null;
    }
    return { mismatch: true};
    }
  }



@Component({
  imports: [
     ReactiveFormsModule,
    RouterModule,
    CommonModule
  ],
  selector: 'app-reset-password',
  styleUrl: './reset-password.css',
  templateUrl: './reset-password.html',
})
export class ResetPassword {
  token = '';
  route = inject(ActivatedRoute)
  router = inject(Router)
  authService = inject(Auth)
  fb = inject(FormBuilder);

  form = this.fb.group({
    password: ['',
    [ 
       Validators.required,
      Validators.minLength(6)
    ]
    ],
    confirmPassword: ['',
      [
        Validators.required,
      Validators.minLength(6),
      
      ]
    ]
  },
{
  validators:matchPassword()
});



  

  constructor(){
    this.route.queryParams.subscribe(params =>{
      this.token = params['token'];
    })
  }


  submit(){
    this.authService.resetPassword({
      token: this.token,
      password: this.form.value.password!,
    }
  ).subscribe({
    next: () => {
        console.log('Reset password');
        this.router.navigate(['/auth/login']);
      },
      error: (err) => {
         if(err && err.error && err.error.message){
          alert(err.error.message)
        }
        console.error(err);
      }
  })
  }
}
