import { Component, inject } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterModule } from '@angular/router';
import { Auth } from '../../../../core/services/auth';
import { CommonModule } from '@angular/common';


@Component({
  imports: [
    ReactiveFormsModule,
    RouterModule,
    CommonModule
    ],
  selector: 'app-register',
  styleUrl: './register.css',
  templateUrl: './register.html',
})
export class Register {
  fb = inject(FormBuilder);
  authService = inject(Auth);
  router = inject(Router);

  form = this.fb.group({
    name: ['', Validators.required],
    email: ['', [Validators.required, Validators.email]],
    password: ['', [
      Validators.required,
      Validators.minLength(6),
      Validators.pattern(/^(?=.*[A-Z])(?=.*\d)(?=.*[!@#$%^&*()_+{}\[\]:;<>,.?~\\/-]).+$/)
    ]],
  });


  submit(){
    this.authService.register({
      name: this.form.value.name!,
      email: this.form.value.email!,
      password: this.form.value.password!
    }).subscribe({
      next: () => {
        console.log('Inscription réussie :');
        this.router.navigate(['/auth/login']);
      },
      error: (err) => {
        console.error('Erreur d\'inscription :', err);
      }
    })
  }
}
