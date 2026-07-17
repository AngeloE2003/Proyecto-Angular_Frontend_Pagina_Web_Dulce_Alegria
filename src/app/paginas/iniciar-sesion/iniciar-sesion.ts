import { Component } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '../../services/auth-service';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-iniciar-sesion',
  imports: [RouterLink,FormsModule],
  templateUrl: './iniciar-sesion.html',
  styleUrl: './iniciar-sesion.css',
})
export class IniciarSesion {
  correo = ""
  contrasena = ""
  errorMessage = ""

  constructor(private authService:AuthService, private router:Router){}

  onLogin(){
    this.authService.login(this.correo,this.contrasena).subscribe({
      next:() => {
        if (this.authService.hasRole('ADMIN') || this.authService.hasRole('ROLE_ADMIN')) {
          this.router.navigate(["/dashboard"]);
        } else {
          this.router.navigate(["/inicio"]);
        }
      },
      error:() => this.errorMessage = "Usuario o contraseña incorrecta"
    })
  }
}
