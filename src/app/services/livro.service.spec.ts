import { LivroService } from "./livro.service";

describe('LivroService', () => {
    let service: LivroService;

    it('should create the service', () => {
        service = new LivroService();
        expect(service).toBeTruthy();
    });
});