import { HttpClient, HttpHeaders } from "@angular/common/http";
import { Injectable } from "@angular/core";
import { Observable } from "rxjs";
import { ProductoResponse } from "../models/productoResponse";

@Injectable({
  providedIn: "root",
})
export class ProductoService {
  private apiURL = "http://localhost:8080/api/productos";
  constructor(private http:HttpClient){}

  private getHeaders(): HttpHeaders{
    const token = localStorage.getItem('token');
    return new HttpHeaders({
      'Authorization': `Bearer ${token}`
    });
  }

  cargarProductosPorCategoria(id_categoria:number): Observable<ProductoResponse[]>{
    return this.http.get<ProductoResponse[]>(`${this.apiURL}/producto/${id_categoria}`,{headers: this.getHeaders()});
  }
}
