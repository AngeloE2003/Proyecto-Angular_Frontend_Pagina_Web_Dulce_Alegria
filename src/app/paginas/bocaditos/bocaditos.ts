import { Component, signal } from '@angular/core';
import { ProductoResponse } from '../../models/productoResponse';
import { ProductoService } from '../../services/producto-service';
import { DecimalPipe } from '@angular/common';
import { CarritoService } from '../../services/carrito-service';
import { ToastService } from '../../services/toast-service';

@Component({
  selector: 'app-bocaditos',
  imports: [DecimalPipe],
  templateUrl: './bocaditos.html',
  styleUrl: './bocaditos.css',
})
export class Bocaditos {
  bocaditos = signal<ProductoResponse[]>([]);
  error: string | null = null;

  constructor(
    private service: ProductoService,
    private carrito: CarritoService,
    private toast: ToastService
  ){}

  ngOnInit(): void {
    this.cargarBocaditos()
  }
  cargarBocaditos(){
    this.service.cargarProductosPorCategoria(4).subscribe({
      next: (data) => {
        this.bocaditos.set(data);
        console.log("Bocaditos cargados:",data);
      },
      error: (err) => {
        this.error = "Error al cargar el catálogo de bocaditos";
        console.error(err);
      }
    });
  }
  agregarAlCarrito(producto: ProductoResponse): void {
    this.carrito.agregar(producto);
    this.toast.mostrar(`"${producto.nombre}" se agregó al carrito`);
  }
}
