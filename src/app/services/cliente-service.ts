import { HttpClient, HttpHeaders } from "@angular/common/http";
import { Injectable } from "@angular/core";
import { ClienteResponse } from "../models/clienteResponse";
import { Observable } from "rxjs";

@Injectable({
  providedIn: "root",
})
export class ClienteService {

  private apiURL= "http://localhost:8080/api/clientes"

  constructor(private http : HttpClient){}

  private getHeaders(): HttpHeaders{
    const token = localStorage.getItem('token');
    return new HttpHeaders({
      'Authorization': `Bearer ${token}`
    });
  }

  registrar(cliente:ClienteResponse):Observable<ClienteResponse>{
    return this.http.post<ClienteResponse>(this.apiURL,cliente,{headers: this.getHeaders()})
  }

  cargarClientes(): Observable<ClienteResponse[]> {
    return this.http.get<ClienteResponse[]>(this.apiURL, { headers: this.getHeaders() });
  }

  actualizar(id: number, cliente: ClienteResponse): Observable<ClienteResponse> {
    return this.http.put<ClienteResponse>(`${this.apiURL}/${id}`, cliente, { headers: this.getHeaders() });
  }

  eliminar(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiURL}/${id}`, { headers: this.getHeaders() });
  }
}
