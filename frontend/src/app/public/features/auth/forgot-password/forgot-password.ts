import { CommonModule } from '@angular/common';
import { Component, inject } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { RouterModule } from '@angular/router';
import { Auth } from '../../../../core/services/auth';

@Component({
  imports: [
    ReactiveFormsModule, 
    CommonModule, 
    RouterModule
  ],
  selector: 'app-forgot-password',
  styleUrl: './forgot-password.css',
  templateUrl: './forgot-password.html',
})
export class ForgotPassword {
  fb = inject(FormBuilder);
  authService = inject(Auth);

  form = this.fb.group({
    email: ['', [Validators.required, Validators.email]],
  });

    submit(){
      this.authService.forgotPassword(
      this.form.value.email!
    ).subscribe({
      next: () => {
        console.log('Forgot password');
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
 