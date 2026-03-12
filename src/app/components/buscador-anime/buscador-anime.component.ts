import { Component, OnInit } from '@angular/core';
import { FormControl } from '@angular/forms';
import { AnimeService } from '../../services/anime.service';
import { Anime } from '../../models/anime.model';
import { debounceTime, distinctUntilChanged } from 'rxjs/operators';
import { PageEvent } from '@angular/material/paginator';
import { MatDialog } from '@angular/material/dialog';
import { DetalleAnimeComponent } from '../detalle-anime/detalle-anime.component';

@Component({
  selector: 'app-buscador-anime',
  templateUrl: './buscador-anime.component.html',
  styleUrls: ['./buscador-anime.component.css']
})
export class BuscadorAnimeComponent implements OnInit {

  searchControl = new FormControl('');
  animes: Anime[] = [];
  totalResults = 0;
  pageSize = 25;
  currentPage = 1;

  constructor(private animeService: AnimeService, public dialog: MatDialog) { }

  abrirModal(anime: Anime) {
    this.dialog.open(DetalleAnimeComponent, {
      width: '500px',
      data: anime 
    });
  } 

  ngOnInit(): void {
    this.searchControl.valueChanges.pipe(
      debounceTime(500),
      distinctUntilChanged()
    ).subscribe(valor => {
      if (valor && valor.length > 2) {
        this.currentPage = 1;
        this.realizarBusqueda(valor, this.currentPage);
      }
    });
  }

  realizarBusqueda(termino: string, pagina: number) {
    this.animeService.buscarAnime(termino, pagina).subscribe(res => {
      this.animes = res.data;
      this.totalResults = res.pagination.items.total;
    });
  }

  cambiarPagina(event: PageEvent) {
    this.currentPage = event.pageIndex + 1;
    const termino = this.searchControl.value as string;
    this.realizarBusqueda(termino, this.currentPage);
  }
}