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

    it('should call onChange when the classificar method is called', () => {
        const onChangeSpy = jest.spyOn(component, 'onChange');
        const classificacao = 3;
        component.classificar(classificacao);
        expect(onChangeSpy).toHaveBeenCalled();
    })

    it('should call onTouched when the classificar method is called', () => {
        const onChangeSpy = jest.spyOn(component, 'onTouched');
        const classificacao = 3;
        component.classificar(classificacao);
        expect(onChangeSpy).toHaveBeenCalled();
    })

    it('should not update the rating when the readonly property is true', () => {
        const onChangeSpy = jest.spyOn(component, 'onTouched');
        component.readOnly = true;
        const classificacao= 5;
        component.classificar(classificacao);
        expect(onChangeSpy).not.toHaveBeenCalled();
        expect(component.classificacao).not.toBe(classificacao);
    })

});