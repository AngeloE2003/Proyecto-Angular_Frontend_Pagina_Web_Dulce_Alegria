import { computed, effect, Injectable, signal } from "@angular/core";
import { ProductoResponse } from "../models/productoResponse";

export interface ItemCarrito {
  id_producto: string;
  nombre: string;
  precio: number;
  imagen_url: string;
  cantidad: number;
}

@Injectable({
  providedIn: "root",
})

export class CarritoService {
  private readonly STORAGE_KEY = 'da_carrito';

  items = signal<ItemCarrito[]>(this.cargarDesdeStorage());

  total = computed(() =>
    this.items().reduce((acc, item) => acc + item.precio * item.cantidad, 0)
  );

  cantidadTotal = computed(() =>
    this.items().reduce((acc, item) => acc + item.cantidad, 0)
  );

  constructor() {

    effect(() => {
      localStorage.setItem(this.STORAGE_KEY, JSON.stringify(this.items()));
    });
  }

  private cargarDesdeStorage(): ItemCarrito[] {
    try {
      const guardado = localStorage.getItem(this.STORAGE_KEY);
      return guardado ? JSON.parse(guardado) : [];
    } catch {
      return [];
    }
  }

  agregar(producto: ProductoResponse): void {
    this.items.update((actuales) => {
      const index = actuales.findIndex(
        (item) => item.id_producto === producto.id_producto
      );

      if (index > -1) {
        const copia = [...actuales];
        copia[index] = {
          ...copia[index],
          cantidad: copia[index].cantidad + 1,
        };
        return copia;
      }

      return [
        ...actuales,
        {
          id_producto: producto.id_producto,
          nombre: producto.nombre,
          precio: producto.precio,
          imagen_url: producto.imagen_url,
          cantidad: 1,
        },
      ];
    });
  }

  incrementar(id_producto: string): void {
    this.items.update((actuales) =>
      actuales.map((item) =>
        item.id_producto === id_producto
          ? { ...item, cantidad: item.cantidad + 1 }
          : item
      )
    );
  }

  decrementar(id_producto: string): void {
    this.items.update((actuales) =>
      actuales
        .map((item) =>
          item.id_producto === id_producto
            ? { ...item, cantidad: item.cantidad - 1 }
            : item
        )
        .filter((item) => item.cantidad > 0)
    );
  }

  quitar(id_producto: string): void {
    this.items.update((actuales) =>
      actuales.filter((item) => item.id_producto !== id_producto)
    );
  }

  vaciar(): void {
    this.items.set([]);
  }
}
