import { ComponentFixture, TestBed } from '@angular/core/testing';

import { BuscadorAnimeComponent } from './buscador-anime.component';

describe('BuscadorAnimeComponent', () => {
  let component: BuscadorAnimeComponent;
  let fixture: ComponentFixture<BuscadorAnimeComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ BuscadorAnimeComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(BuscadorAnimeComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
