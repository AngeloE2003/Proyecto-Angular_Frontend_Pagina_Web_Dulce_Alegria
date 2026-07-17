import { Component, OnInit, signal } from '@angular/core';
import { ProductoResponse } from '../../models/productoResponse';
import { ProductoService } from '../../services/producto-service';
import { DecimalPipe } from '@angular/common';
import { CarritoService } from '../../services/carrito-service';
import { ToastService } from '../../services/toast-service';

@Component({
  selector: 'app-postres',
  imports: [DecimalPipe],
  templateUrl: './postres.html',
  styleUrl: './postres.css',
})
export class Postres implements OnInit{
  postres = signal<ProductoResponse[]>([]);
  error: string | null = null;
  constructor(
      private service: ProductoService,
      private carrito: CarritoService,
      private toast: ToastService
  ){}

  ngOnInit(): void {
    this.cargarPostres()
  }
  cargarPostres(){
    this.service.cargarProductosPorCategoria(3).subscribe({
      next: (data) => {
        this.postres.set(data);
        console.log("Postres cargados:",data);
      },
      error: (err) => {
        this.error = "Error al cargar el catálogo de postres";
        console.error(err);
      }
    });
  }

  agregarAlCarrito(producto: ProductoResponse): void {
    this.carrito.agregar(producto);
    this.toast.mostrar(`"${producto.nombre}" se agregó al carrito`);
  }
}
