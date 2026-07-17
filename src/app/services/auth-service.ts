import { HttpClient } from "@angular/common/http";
import { Injectable, signal } from "@angular/core";
import { tap } from "rxjs";

interface LoginResponse {
  token: string;
  roles: string[];
  nombre?: string;
  direccion?: string;
  telefono?: string;
  correo?: string;
}

@Injectable({
  providedIn: "root",
})
export class AuthService {
  private apiUrl = "http://localhost:8080/api/auth";

  currentUserRoles = signal<string[]>([]);
  currentUser = signal<{ nombre?: string; direccion?: string; telefono?: string; correo?: string } | null>(null);

  constructor(private http:HttpClient){
    const roles = localStorage.getItem("roles")
    if(roles) this.currentUserRoles.set(JSON.parse(roles))

    const usuarioGuardado = localStorage.getItem("usuario")
    if(usuarioGuardado) {
      this.currentUser.set(JSON.parse(usuarioGuardado))
    }
  }

  login(correo:string, contrasena: string){
    return this.http.post<LoginResponse>(`${this.apiUrl}/login`,{correo,contrasena})
      .pipe(
        tap( res => {
          localStorage.setItem("token",res.token)
          localStorage.setItem("roles",JSON.stringify(res.roles))
          this.currentUserRoles.set(res.roles)

          const usuario = {
            nombre: res.nombre,
            direccion: res.direccion,
            telefono: res.telefono,
            correo: res.correo,
          };

          this.currentUser.set(usuario);
          localStorage.setItem("usuario", JSON.stringify(usuario));
        })
      )
  }

  hasRole(role:string):boolean{
    const normalizedRole = role.toUpperCase();
    const normalizedRoles = this.currentUserRoles().map(r => r.toUpperCase());

    return normalizedRoles.includes(normalizedRole);
  }

  isLoggedIn(): boolean {
    return localStorage.getItem("token") !== null;
  }

  logout(){
    localStorage.clear()
    this.currentUserRoles.set([])
    this.currentUser.set(null)
  }
}
