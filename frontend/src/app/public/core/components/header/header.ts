import { Component, inject } from '@angular/core';
import {RouterModule } from '@angular/router';
import { Auth } from '../../../../core/services/auth';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [
    RouterModule
  ],
  templateUrl: './header.html',
  styleUrl: './header.css'
})
export class Header {

  authService = inject(Auth)
}
