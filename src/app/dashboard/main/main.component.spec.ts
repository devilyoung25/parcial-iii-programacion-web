import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { AuthService } from '@core';
import { MainComponent } from './main.component';

describe('MainComponent', () => {
  const auth = jasmine.createSpyObj<AuthService>('AuthService', ['getAuthFromSessionStorage']);

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [MainComponent],
      providers: [provideRouter([]), { provide: AuthService, useValue: auth }],
    });
  });

  for (const [rol_id, rol] of [[1, 'Administrador'], [2, 'Usuario']] as const) {
    it(`muestra el rol ${rol} devuelto por la API`, () => {
      auth.getAuthFromSessionStorage.and.returnValue({
        id: 7, nombre: 'Persona de prueba', email: 'demo@example.test',
        administrador_id: null, rol_id, rol, permisos: [],
      });
      const fixture = TestBed.createComponent(MainComponent);
      fixture.detectChanges();

      expect(fixture.nativeElement.textContent).toContain(`Rol: ${rol}`);
    });
  }
});
