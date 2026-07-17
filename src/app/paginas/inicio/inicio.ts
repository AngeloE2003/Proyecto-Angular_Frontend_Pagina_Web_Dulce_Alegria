import { Component, OnInit, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ProductoResponse } from '../../models/productoResponse';
import { ProductoService } from '../../services/producto-service';
import { DecimalPipe } from '@angular/common';
import { CarritoService } from '../../services/carrito-service';
import { ToastService } from '../../services/toast-service';

@Component({
  selector: 'app-inicio',
  imports: [RouterLink, DecimalPipe],
  templateUrl: './inicio.html',
  styleUrl: './inicio.css',
})
export class Inicio implements OnInit{
  promociones = signal<ProductoResponse[]>([])
  error: string | null = null;

  constructor(
    private service : ProductoService,
    private carrito: CarritoService,
    private toast: ToastService

  ){}

  ngOnInit(): void {
    this.cargarPromociones()
  }

  cargarPromociones(){
    this.service.cargarProductosPorCategoria(1).subscribe({
      next:(data) =>{
        this.promociones.set(data);
        console.log("Promociones cargadas:",data);
      },
      error:(err) =>{
        this.error = "Error al cargar las promociones";
        //console.error(err);
      }
    });
  }

  agregarAlCarrito(producto: ProductoResponse): void {
    this.carrito.agregar(producto);
    this.toast.mostrar(`"${producto.nombre}" se agregó al carrito`);
  }
}
