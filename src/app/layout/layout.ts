import { Component, inject } from '@angular/core';
import { Router, RouterLink, RouterOutlet } from '@angular/router';
import { AuthService } from '../services/auth-service';
import { FormsModule } from '@angular/forms';
import { ToastService } from '../services/toast-service';

@Component({
  selector: 'app-layout',
  imports: [RouterLink, RouterOutlet, FormsModule],
  templateUrl: './layout.html',
  styleUrl: './layout.css'
})
export class Layout {
  
  constructor(public authService: AuthService, private router: Router) {}

  cerrarSesion() {
    this.authService.logout();
    this.router.navigate(['/iniciar-sesion']);
  }

  toast = inject(ToastService);
}
