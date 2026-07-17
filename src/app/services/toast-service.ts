import { Injectable, signal } from "@angular/core";

@Injectable({
  providedIn: "root",
})
export class ToastService {
   mensaje = signal<string | null>(null);
  private temporizador: ReturnType<typeof setTimeout> | null = null;

  mostrar(texto: string, duracionMs = 2200): void {
    if (this.temporizador) {
      clearTimeout(this.temporizador);
    }
    this.mensaje.set(texto);
    this.temporizador = setTimeout(() => {
      this.mensaje.set(null);
      this.temporizador = null;
    }, duracionMs);
  }
}
