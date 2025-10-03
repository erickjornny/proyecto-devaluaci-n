import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface Aplicacion {
  idaplicacion?: string;
  descripcion: string;
  fechacreacion: string;
  usuariocreacion: string;
  fechaactualizacion?: string;
  usuarioactualizacion?: string;
  estado: boolean;
}

@Injectable({
  providedIn: 'root'
})
export class AplicacionService {
  private apiUrl = 'http://localhost:3000/aplicaciones'; // Backend NestJS

  constructor(private http: HttpClient) {}

  getAplicaciones(): Observable<Aplicacion[]> {
    return this.http.get<Aplicacion[]>(this.apiUrl);
  }

  getAplicacion(id: string): Observable<Aplicacion> {
    return this.http.get<Aplicacion>(`${this.apiUrl}/${id}`);
  }

  createAplicacion(app: Aplicacion): Observable<Aplicacion> {
    return this.http.post<Aplicacion>(this.apiUrl, app);
  }

  updateAplicacion(id: string, app: Aplicacion): Observable<Aplicacion> {
    return this.http.put<Aplicacion>(`${this.apiUrl}/${id}`, app);
  }

  deleteAplicacion(id: string): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`);
  }
}
