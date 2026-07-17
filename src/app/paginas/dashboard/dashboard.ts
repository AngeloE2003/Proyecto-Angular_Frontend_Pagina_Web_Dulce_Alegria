import { Component, OnInit, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { DashboardService } from '../../services/dashboard-service';
import { ClienteService } from '../../services/cliente-service';
import { ToastService } from '../../services/toast-service';
import { KpiResponse } from '../../models/kpiResponse';
import { CategoriaStats } from '../../models/categoriaStats';
import { VentaMensual } from '../../models/ventaMensual';
import { PedidoReciente } from '../../models/pedidoReciente';
import { ClienteResponse } from '../../models/clienteResponse';

@Component({
  selector: 'app-dashboard',
  imports: [RouterLink, CommonModule, FormsModule],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.css',
})
export class Dashboard implements OnInit{
  // Creamos la señal vacía al inicio
  kpis = signal<KpiResponse | null>(null);

  categorias = signal<CategoriaStats[]>([]);

  resumenVentas = signal<VentaMensual[]>([]);

  pedidosRecientes = signal<PedidoReciente[]>([])

  // --- Usuarios registrados (tabla debajo de Pedidos Recientes) ---
  clientes = signal<ClienteResponse[]>([]);
  clienteEditandoId = signal<number | null>(null);
  formEdicion: ClienteResponse = this.formVacio();

  constructor(
    private service: DashboardService,
    private clienteService: ClienteService,
    private toast: ToastService
  ) {}

  ngOnInit(): void {
    this.cargarKpi()
    this.cargarCategoriasStats()
    this.cargarVentaMensual()
    this.cargarPedidosRecientes()
    this.cargarClientes()
  }
  cargarKpi(){
    this.service.cargarKpi().subscribe({
      next:(data) => {
        this.kpis.set(data);
      },
      error:(err) => {
        console.error(err);
      }
    })
  }

  cargarCategoriasStats(){
    this.service.cargarCategoriaStats().subscribe({
      next:(data) => {
        this.categorias.set(data);
      },
      error:(err) => {
        console.error(err)
      }
    })
  }

  cargarVentaMensual(){
    this.service.cargarVentasMensuales().subscribe({
      next:(data) => {
        this.resumenVentas.set(data);
      },
      error:(err) => {
        console.error(err)
      }
    })
  }

  cargarPedidosRecientes(){
    this.service.cargarPedidosRecientes().subscribe({
      next:(data) => {
        this.pedidosRecientes.set(data);
      },
      error:(err) => {
        console.error(err)
      }
    })
  }

  cargarClientes(){
    this.clienteService.cargarClientes().subscribe({
      next: (data) => {
        this.clientes.set(data);
      },
      error: (err) => {
        console.error(err);
        this.toast.mostrar('No se pudo cargar la lista de usuarios');
      }
    });
  }

  private formVacio(): ClienteResponse {
    return {
      dni: '',
      nombre_completo: '',
      correo: '',
      telefono: '',
      direccion: '',
      contrasena: '',
    };
  }

  iniciarEdicion(cliente: ClienteResponse): void {
    this.clienteEditandoId.set(cliente.id_cliente!);
    // La contraseña se deja vacía a propósito: si el admin no escribe una nueva,
    // el backend conserva la que ya existe.
    this.formEdicion = { ...cliente, contrasena: '' };
  }

  cancelarEdicion(): void {
    this.clienteEditandoId.set(null);
    this.formEdicion = this.formVacio();
  }

  guardarEdicion(id: number): void {
    this.clienteService.actualizar(id, this.formEdicion).subscribe({
      next: (actualizado) => {
        this.clientes.update((lista) =>
          lista.map((c) => (c.id_cliente === id ? actualizado : c))
        );
        this.toast.mostrar('Usuario actualizado correctamente');
        this.cancelarEdicion();
      },
      error: (err) => {
        console.error(err);
        this.toast.mostrar('No se pudo actualizar el usuario');
      }
    });
  }

  eliminarCliente(cliente: ClienteResponse): void {
    const confirmado = window.confirm(
      `¿Seguro que quieres eliminar a "${cliente.nombre_completo}"? Esta acción no se puede deshacer.`
    );
    if (!confirmado) return;

    this.clienteService.eliminar(cliente.id_cliente!).subscribe({
      next: () => {
        this.clientes.update((lista) =>
          lista.filter((c) => c.id_cliente !== cliente.id_cliente)
        );
        this.toast.mostrar('Usuario eliminado correctamente');
      },
      error: (err) => {
        console.error(err);
        if (err.status === 409) {
          this.toast.mostrar('No se puede eliminar: el usuario tiene pedidos registrados');
        } else {
          this.toast.mostrar('No se pudo eliminar el usuario');
        }
      }
    });
  }

  // MÉTODO OBLIGATORIO PARA QUE LA GRÁFICA CREZCA EN CSS
  alturaBarra(ventas: number): number {
    // Si tu meta mensual es vender 10,000 soles, ajusta este número.
    // Esto calculará qué porcentaje de la barra se pinta.
    const maxVentasEsperadas = 10000; 
    let porcentaje = (ventas / maxVentasEsperadas) * 100;
    
    // Evitar que la barra se salga del recuadro si superas la meta
    return porcentaje > 100 ? 100 : porcentaje; 
  }

}
