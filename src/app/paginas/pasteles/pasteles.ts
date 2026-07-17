import { Component, OnInit, signal, Signal } from '@angular/core';
import { ProductoResponse } from '../../models/productoResponse';
import { ProductoService } from '../../services/producto-service';
import { DecimalPipe } from '@angular/common';
import { CarritoService } from '../../services/carrito-service';
import { ToastService } from '../../services/toast-service';

@Component({
  selector: 'app-pasteles',
  imports: [DecimalPipe],
  templateUrl: './pasteles.html',
  styleUrl: './pasteles.css',
})
export class Pasteles implements OnInit {
  pasteles = signal<ProductoResponse[]>([]);
  error: string | null = null;

  constructor(
    private service: ProductoService,
    private carrito: CarritoService,
    private toast: ToastService
  ){}

  ngOnInit(): void {
    this.cargarPasteles()
  }
  cargarPasteles(){
    this.service.cargarProductosPorCategoria(2).subscribe({
      next: (data) => {
        this.pasteles.set(data);
        console.log("Pasteles cargados:",data);
      },
      error: (err) => {
        this.error = "Error al cargar el catálogo de pasteles";
        console.error(err);
      }
    });
  }

  agregarAlCarrito(producto: ProductoResponse): void {
    this.carrito.agregar(producto);
    this.toast.mostrar(`"${producto.nombre}" se agregó al carrito`);
  }
}
