import { HttpClient, HttpHeaders } from "@angular/common/http";
import { Injectable } from "@angular/core";
import { Observable } from "rxjs";
import { CategoriaResponse } from "../models/categoriaResponse";

@Injectable({
  providedIn: "root",
})
export class CategoriaService {
  private apiURL = "http://localhost:8080/api/categorias";
  constructor(private http:HttpClient){}

  private getHeaders(): HttpHeaders{
    const token = localStorage.getItem('token');
    return new HttpHeaders({
      'Authorization': `Bearer ${token}`
    });
  }

  cargarCategorias(): Observable<CategoriaResponse[]>{
    return this.http.get<CategoriaResponse[]>(this.apiURL, {headers: this.getHeaders()});
  }
}
