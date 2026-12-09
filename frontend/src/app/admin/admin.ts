import { Component } from '@angular/core';
import { RouterModule } from '@angular/router';
import { Header } from './core/components/header/header';
import { Footer } from './core/components/footer/footer';
import { MatSidenavModule } from '@angular/material/sidenav';
import { Sidebar } from './core/components/sidebar/sidebar';

@Component({
  imports: [
    RouterModule,
    Header,
    Footer,
    MatSidenavModule,
    Sidebar
  
  ],
  selector: 'app-admin',
  styleUrl: './admin.css',
  templateUrl: './admin.html',
})
export class Admin {}
