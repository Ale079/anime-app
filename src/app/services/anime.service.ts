import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { JikanResponse } from '../models/anime.model';

@Injectable({
  providedIn: 'root'
})
export class AnimeService {
  private apiUrl = 'https://api.jikan.moe/v4/anime';

  constructor(private http: HttpClient) { }

  // Implementación de buscador por Endpoint
  buscarAnime(nombre: string, pagina: number = 1): Observable<JikanResponse> {
    return this.http.get<JikanResponse>(`${this.apiUrl}?q=${nombre}&page=${pagina}`);
  }
}