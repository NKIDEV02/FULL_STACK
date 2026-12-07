import { CommonModule } from '@angular/common';
import { Component, inject } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Auth } from '../../../../core/services/auth';
import { RouterModule } from '@angular/router';

@Component({
  imports: [
    ReactiveFormsModule, CommonModule, RouterModule
  ],
  selector: 'app-login',
  styleUrl: './login.css',
  templateUrl: './login.html',
})
export class Login {

  fb = inject(FormBuilder);
  authService = inject(Auth);

  form = this.fb.group({
    email: ['', [Validators.required, Validators.email]],
    password: ['', Validators.required],
  });


  submit(){
    this.authService.login({
      email: this.form.value.email!,
      password: this.form.value.password!
    }).subscribe({
      next: (response) => {
        console.log('Connexion réussie :', response);
      },
      error: (err) => {
         if(err && err.error && err.error.message){
          alert(err.error.message)
        }
        console.error('Erreur de connexion :', err);
      }
    })
  }
}
