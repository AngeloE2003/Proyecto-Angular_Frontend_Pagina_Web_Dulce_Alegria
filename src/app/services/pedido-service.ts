import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { PedidoRequest, PedidoResponse } from '../models/pedidoRequest';

@Injectable({
  providedIn: 'root',
})
export class PedidoService {
  private apiURL = 'http://localhost:8080/api/pedidos';

  constructor(private http: HttpClient) {}

  private getHeaders(): HttpHeaders {
    const token = localStorage.getItem('token');
    return new HttpHeaders({
      Authorization: `Bearer ${token}`,
    });
  }

  crear(request: PedidoRequest): Observable<PedidoResponse> {
    return this.http.post<PedidoResponse>(this.apiURL, request, {
      headers: this.getHeaders(),
    });
  }
}
