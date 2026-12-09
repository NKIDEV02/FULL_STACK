import { Component, EventEmitter, inject, Output } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatToolbarModule } from '@angular/material/toolbar';
import { Auth } from '../../../../core/services/auth';


@Component({
  imports: [
    MatToolbarModule,
    MatIconModule,
    MatButtonModule
  ],
  selector: 'app-header',
  styleUrl: './header.css',
  templateUrl: './header.html',
})
export class Header {
  @Output() toggleBtnClicked = new EventEmitter<void>();
  authService = inject(Auth)
}
