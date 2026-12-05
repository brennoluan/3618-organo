import { ComponentFixture, TestBed } from '@angular/core/testing';
import { FormBuilder } from '@angular/forms';
import { RouterTestingModule } from '@angular/router/testing';

import { LivroService } from '../../services/livro.service';
import { ListaLivrosComponent } from './lista-livros.component';

describe('ListaLivrosComponent', () => {
  let component: ListaLivrosComponent;
  let fixture: ComponentFixture<ListaLivrosComponent>;
  let service: LivroService;

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [RouterTestingModule],
      providers: [FormBuilder, LivroService],
    });
    fixture = TestBed.createComponent(ListaLivrosComponent);
    component = fixture.componentInstance;
    service = TestBed.inject(LivroService);
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should render a section for each genre', () => {
    const generos = fixture.nativeElement.querySelectorAll('.generos');
    expect(generos.length).toBe(component.generos.length);
  });

  it('should render a book for each genre', () => {
    component.generos.forEach((genero) => {
      const livros = fixture.nativeElement.querySelectorAll(
        `.${genero.id} app-livro`,
      );
      expect(livros.length).toBe(
        service.obterLivrosPorGenero(genero.id).length,
      );
    });
  });

  it('should render a button to create a new card', () => {
    const button = fixture.nativeElement.querySelector('button');
    expect(button).toBeTruthy();
    expect(button.textContent).toContain('Criar novo card');
  });
});
