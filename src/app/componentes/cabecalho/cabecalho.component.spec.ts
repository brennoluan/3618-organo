import { describe, it, expect, beforeEach } from "@jest/globals";
import { ComponentFixture, TestBed } from "@angular/core/testing";
import { CabecalhoComponent } from "./cabecalho.component";

describe('CabecalhoComponent', () => {
    let component: CabecalhoComponent;
    let fixture: ComponentFixture<CabecalhoComponent>;

    beforeEach(() => {
        TestBed.configureTestingModule({
            imports: [CabecalhoComponent]
        })
        fixture = TestBed.createComponent(CabecalhoComponent);
        component = fixture.componentInstance;
    });

    it('should create the component', () => {
        expect(component).toBeTruthy();
    });

    it('should define default values for src and alt', () => {
        expect(component.src).toBeDefined();
        expect(component.alt).toBeDefined();
    });

    it('should render the content based on the src and alt properties', () => {
        component.src = 'https://example.com/test-image.jpg';
        component.alt = 'Imagem teste';
        expect(component).toMatchSnapshot();
    })

});