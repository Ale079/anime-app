import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { HttpClientModule } from '@angular/common/http'; 
import { ReactiveFormsModule } from '@angular/forms';     

import { MatInputModule } from '@angular/material/input';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatIconModule } from '@angular/material/icon';
import { MatCardModule } from '@angular/material/card';
import { MatPaginatorModule } from '@angular/material/paginator';
import { MatDialogModule } from '@angular/material/dialog';

import { AppComponent } from './app.component';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { BuscadorAnimeComponent } from './components/buscador-anime/buscador-anime.component';
import { DetalleAnimeComponent } from './components/detalle-anime/detalle-anime.component';

import { RouterModule } from '@angular/router';

@NgModule({
  declarations: [
    AppComponent, 
    BuscadorAnimeComponent, 
    DetalleAnimeComponent
  ],
  imports: [
    BrowserModule,
    HttpClientModule,
    ReactiveFormsModule,
    BrowserAnimationsModule,
    RouterModule.forRoot([]), 
    MatInputModule,
    MatFormFieldModule,
    MatIconModule,
    MatCardModule,
    MatPaginatorModule,
    MatDialogModule
  ],
  entryComponents: [
    DetalleAnimeComponent
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }