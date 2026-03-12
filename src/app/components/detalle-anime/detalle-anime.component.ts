import { Component, Inject } from '@angular/core';
import { MAT_DIALOG_DATA } from '@angular/material/dialog';
import { Anime } from '../../models/anime.model';

@Component({
  selector: 'app-detalle-anime',
  templateUrl: './detalle-anime.component.html'
})
export class DetalleAnimeComponent {
  // Injectamos los datos que vienen del componente buscador
  constructor(@Inject(MAT_DIALOG_DATA) public data: Anime) { }
}