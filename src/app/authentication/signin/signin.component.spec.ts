import { TestBed } from '@angular/core/testing';
import { Router } from '@angular/router';
import { AuthService } from '@core';
import { of } from 'rxjs';
import { SigninComponent } from './signin.component';

describe('SigninComponent', () => {
  it('abre el Dashboard tras un inicio de sesión exitoso', () => {
    const auth = jasmine.createSpyObj<AuthService>('AuthService', ['login']);
    auth.login.and.returnValue(of({
      token: 'demo',
      usuario: {
        id: 1, nombre: 'Persona de prueba', email: 'demo@example.test',
        administrador_id: null, rol_id: 1, rol: 'Administrador', permisos: [],
      },
    }));
    const router = jasmine.createSpyObj<Router>('Router', ['navigate']);
    TestBed.configureTestingModule({
      imports: [SigninComponent],
      providers: [
        { provide: AuthService, useValue: auth },
        { provide: Router, useValue: router },
      ],
    });
    const component = TestBed.createComponent(SigninComponent).componentInstance;
    component.authForm.setValue({ username: 'demo@example.test', password: 'demo1234' });
    component.onSubmit();

    expect(auth.login).toHaveBeenCalledOnceWith('demo@example.test', 'demo1234');
    expect(router.navigate).toHaveBeenCalledOnceWith(['/dashboard/main']);
  });
});
