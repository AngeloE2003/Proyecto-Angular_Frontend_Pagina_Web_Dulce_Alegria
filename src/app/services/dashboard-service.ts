import { HttpClient, HttpHeaders } from "@angular/common/http";
import { Injectable } from "@angular/core";
import { Observable } from "rxjs";
import { KpiResponse } from "../models/kpiResponse";
import { CategoriaStats } from "../models/categoriaStats";
import { VentaMensual } from "../models/ventaMensual";
import { PedidoReciente } from "../models/pedidoReciente";

@Injectable({
  providedIn: "root",
})
export class DashboardService {
  private apiURL = 'http://localhost:8080/api/dashboard';

  private getHeaders(): HttpHeaders{
    const token = localStorage.getItem('token');
    return new HttpHeaders({
      'Authorization': `Bearer ${token}`
    });
  }

  constructor(private http:HttpClient){}
  cargarKpi(): Observable<KpiResponse>{
    return this.http.get<KpiResponse>(`${this.apiURL}/kpis`,{headers: this.getHeaders()});
  }

  cargarCategoriaStats(): Observable<CategoriaStats[]>{
    return this.http.get<CategoriaStats[]>(`${this.apiURL}/categorias`,{headers: this.getHeaders()});
  }

  cargarVentasMensuales(): Observable<VentaMensual[]>{
    return this.http.get<VentaMensual[]>(`${this.apiURL}/ventas`,{headers: this.getHeaders()})
  }

  cargarPedidosRecientes(): Observable<PedidoReciente[]> {
    return this.http.get<PedidoReciente[]>(`${this.apiURL}/pedidos-recientes`,{headers: this.getHeaders()});
  }
}
