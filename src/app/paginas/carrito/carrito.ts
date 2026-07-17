import { DecimalPipe } from '@angular/common';
import { Component, computed, effect, inject, OnInit } from '@angular/core';
import { FormsModule, NgForm } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { CarritoService, ItemCarrito } from '../../services/carrito-service';
import { ToastService } from '../../services/toast-service';
import { AuthService } from '../../services/auth-service';
import { PedidoService } from '../../services/pedido-service';

@Component({
  selector: 'app-carrito',
  imports: [DecimalPipe,FormsModule,RouterLink],
  templateUrl: './carrito.html',
  styleUrl: './carrito.css',
})
export class Carrito implements OnInit {
  carritoService = inject(CarritoService);
  private toast = inject(ToastService);
  private pedidoService = inject(PedidoService);
  auth = inject(AuthService);

  items = this.carritoService.items;
  total = this.carritoService.total;
  estaLogueado = computed(() => this.auth.isLoggedIn());
  cliente = this.auth.currentUser;

  detalles = '';
  enviando = false;

  private ultimoResumenAuto = '';

  constructor() {
    effect(() => {
      const resumen = this.generarResumen(this.items());
      const actual = this.detalles.trim();

      if (actual === '' || actual === this.ultimoResumenAuto.trim()) {
        this.detalles = resumen;
      }
      this.ultimoResumenAuto = resumen;
    });
  }

  ngOnInit(): void {}

  private generarResumen(items: ItemCarrito[]): string {
    if (items.length === 0) {
      return '';
    }
    const lineas = items.map((item) => `${item.cantidad}x ${item.nombre}`);
    return `Pedido: ${lineas.join(', ')}.`;
  }

  incrementar(id_producto: string): void {
    this.carritoService.incrementar(id_producto);
  }

  decrementar(id_producto: string): void {
    this.carritoService.decrementar(id_producto);
  }

  quitar(id_producto: string, nombre: string): void {
    this.carritoService.quitar(id_producto);
    this.toast.mostrar(`"${nombre}" se eliminó del carrito`);
  }

  vaciarCarrito(): void {
    this.carritoService.vaciar();
    this.toast.mostrar('El carrito se vació');
  }

  confirmarPedido(form: NgForm): void {
    if (!this.estaLogueado()) {
      this.toast.mostrar('Debes iniciar sesión para confirmar tu pedido');
      return;
    }

    if (this.items().length === 0) {
      this.toast.mostrar('Agrega productos antes de confirmar tu pedido');
      return;
    }

    if (form.invalid) {
      this.toast.mostrar('Completa los detalles del pedido para continuar');
      return;
    }

    this.enviando = true;

    const request = {
      items: this.items().map((item) => ({
        id_producto: Number(item.id_producto),
        cantidad: item.cantidad,
      })),
    };

    this.pedidoService.crear(request).subscribe({
      next: () => {
        this.toast.mostrar('¡Pedido confirmado! Quedó registrado como pendiente, nos pondremos en contacto contigo.');
        this.carritoService.vaciar();
        this.detalles = '';
        this.enviando = false;
      },
      error: (err) => {
        console.error(err);
        if (err.status === 401) {
          this.toast.mostrar('Tu sesión expiró, vuelve a iniciar sesión para confirmar tu pedido');
        } else {
          this.toast.mostrar('No se pudo confirmar el pedido, intenta de nuevo');
        }
        this.enviando = false;
      },
    });
  }
}
