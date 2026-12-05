import { TestBed, ComponentFixture } from '@angular/core/testing';
import { RodapeComponent } from './rodape.component';

describe('RodapeComponent', () => {
    let component: RodapeComponent;
    let fixture: ComponentFixture<RodapeComponent>;

    beforeEach(async () => {
        await TestBed.configureTestingModule({
            imports: [RodapeComponent]
        }).compileComponents();

        fixture = TestBed.createComponent(RodapeComponent);
        component = fixture.componentInstance;
    });

    it('should create the component', () => {
        expect(component).toBeTruthy();
    });

    it('should render the content based on the src and alt properties', () => {
        component.src = 'https://example.com/test-image.jpg';
        component.alt = 'Imagem teste';
        expect(component).toMatchSnapshot();
    })

});