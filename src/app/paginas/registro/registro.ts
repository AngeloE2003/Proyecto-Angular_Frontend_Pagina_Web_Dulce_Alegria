import { Component, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { ClienteResponse } from '../../models/clienteResponse';
import { ClienteService } from '../../services/cliente-service';

@Component({
  selector: 'app-registro',
  imports: [RouterLink, FormsModule, CommonModule],
  templateUrl: './registro.html',
  styleUrl: './registro.css',
})
export class Registro implements OnInit{

  cliente : ClienteResponse = {
    id_cliente : 0,
    dni :'',
    nombre_completo:'',
    correo:'',
    telefono:'',
    direccion:'',
    contrasena:''
  }

  mostrarContrasena:boolean =false;
  isLoading = false;
  error = signal< string | null>(null)


  ngOnInit(): void {
    
  }

  constructor(
    private router : Router,
    private service : ClienteService
  ){}

  mostrar_ocultar(){
    this.mostrarContrasena = !this.mostrarContrasena;
  }

  registrar(){
    this.isLoading = true
    this.error.set(null)

    const operacion = this.service.registrar(this.cliente)
    operacion.subscribe({
      next:() => {
        this.router.navigate(["/inicio"])
      },
      error:(err) => {
        this.error.set("Error al registrar")
        this.isLoading = false
      }
    })
  }

}
