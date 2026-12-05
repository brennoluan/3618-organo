import { beforeEach, describe, expect, it } from "@jest/globals";
import { Livro } from "../componentes/livro/livro";
import { livros } from "../mock-livros";
import { ErroGeneroLiterario, LivroService } from "./livro.service";
import { TestBed } from "@angular/core/testing";

describe('LivroService', () => {
    let service: LivroService;


    beforeEach(() => {
        TestBed.configureTestingModule({
            providers: [LivroService]
        })
        service = TestBed.inject(LivroService);
    });

    it('should create the service', () => {
        expect(service).toBeTruthy();
    });

    it('should add a new book', () => {
        const novoLivro: Livro = {
            titulo: 'Novo Livro',
            autoria: 'Autor do Novo Livro',
            imagem: 'https://example.com/imagem.jpg',
            genero: { id: 'romance', value: 'Romance' },
            dataLeitura: '2023-01-01',
            classificacao: 5
        };
        service.adicionarLivro(novoLivro);
        const livrosRomance = service.obterLivrosPorGenero('romance');
        expect(livrosRomance).toContain(novoLivro);
    });

    it('should retrieve books by genre', () => {
        const livrosRomance = service.obterLivrosPorGenero('romance');
        const livrosFiltrados = livros.filter(livro => livro.genero.id === 'romance');
        expect(livrosRomance).toEqual(livrosFiltrados);
    });

    it('should initialize with the correct genres', () => {
        const generosEsperados = [
            { id: 'romance', value: 'Romance' },
            { id: 'misterio', value: 'Mistério' },
            { id: 'fantasia', value: 'Fantasia' },
            { id: 'ficcao-cientifica', value: 'Ficção Científica' },
            { id: 'tecnicos', value: 'Técnicos' }
        ];
        expect(service.generos).toEqual(generosEsperados);
    });

    it('should throw an error when adding a book with an unknown genre', () => {
        const novoLivro: Livro = {
            titulo: 'Livro com Gênero Desconhecido',
            autoria: 'Autor Desconhecido',
            imagem: 'https://example.com/imagem.jpg',
            genero: { id: 'genero-desconhecido', value: 'Gênero Desconhecido' },
            dataLeitura: '2023-01-01',
            classificacao: 3
        };
        expect(() => service.adicionarLivro(novoLivro)).toThrow(ErroGeneroLiterario);
    });
});