import { TestBed, ComponentFixture } from '@angular/core/testing';
import { AvaliacaoEstrelasComponent } from './avaliacao-estrelas.component';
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
          multi: true,
        },
      ],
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
  });

  it('should call onChange when the classificar method is called', () => {
    const onChangeSpy = jest.spyOn(component, 'onChange');
    const classificacao = 3;
    component.classificar(classificacao);
    expect(onChangeSpy).toHaveBeenCalled();
  });

  it('should call onTouched when the classificar method is called', () => {
    const onChangeSpy = jest.spyOn(component, 'onTouched');
    const classificacao = 3;
    component.classificar(classificacao);
    expect(onChangeSpy).toHaveBeenCalled();
  });

  it('should not update the rating when the readonly property is true', () => {
    const onChangeSpy = jest.spyOn(component, 'onTouched');
    component.readOnly = true;
    const classificacao = 5;
    component.classificar(classificacao);
    expect(onChangeSpy).not.toHaveBeenCalled();
    expect(component.classificacao).not.toBe(classificacao);
  });

  it('should start with the default rating of 1', () => {
    expect(component.classificacao).toBe(1);
  });

  it('should update the classification when the @Input changes', () => {
    component.classificacao = 3;
    fixture.detectChanges();
    expect(component.classificacao).toBe(3);

    component.classificacao = 5;
    fixture.detectChanges();
    expect(component.classificacao).toBe(5);
  });

  it('should ignore invalid values ​​and assign the value 1 to the classification', () => {
    const valoresInvalidos = [-6, 0, 'abc', undefined];
    valoresInvalidos.forEach((valorInvalido) => {
      component.writeValue(valorInvalido as any);
      expect(component.classificacao).toBe(1);
    });
  });

  it('should update the DOM when the classification changes', () => {
    const classificacao = 3;
    component.classificar(classificacao);
    fixture.detectChanges();
    const estrelaPreenchida = fixture.nativeElement.querySelector('.filled');
    expect(estrelaPreenchida).toBeTruthy();
  });
});
