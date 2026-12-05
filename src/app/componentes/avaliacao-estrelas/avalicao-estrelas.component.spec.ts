import { TestBed, ComponentFixture } from '@angular/core/testing';
import { AvaliacaoEstrelasComponent } from "./avaliacao-estrelas.component"
import { NG_VALUE_ACCESSOR } from '@angular/forms';
import { forwardRef } from '@angular/core';

describe('AvaliacaoEstrelasComponent', () => {
    let component: AvaliacaoEstrelasComponent;
    let fixture: ComponentFixture<AvaliacaoEstrelasComponent>;

    beforeEach(async () => {
        await TestBed.configureTestingModule({
            imports: [AvaliacaoEstrelasComponent],
            providers: [
                {
                    provide: NG_VALUE_ACCESSOR,
                    useExisting: forwardRef(() => AvaliacaoEstrelasComponent),
                    multi: true
                }
            ]
        }).compileComponents();

        fixture = TestBed.createComponent(AvaliacaoEstrelasComponent);
        component = fixture.componentInstance;
        component.readOnly = false;
    });

    it('should create the component', () => {
        expect(component).toBeTruthy();
    });

    it('should assign a value to the classification when the writeValue method is called', () => {
        const classificacao = 3;
        component.writeValue(classificacao);
        expect(component.classificacao).toBe(classificacao);
    })

});