# Nexo Proyectos

Aplicación del parcial final de Programación Web, basada en la
[plantilla Angular de la profesora](https://github.com/jgomez04/project-programacionWeb-Frontend).
La API y el esquema PostgreSQL están en el
[repositorio del backend](https://github.com/devilyoung25/parcial-ii-programacion-web).
El [portafolio modernizado](https://github.com/devilyoung25/portafolio-modernizado)
corresponde a la entrega de HTML y CSS del tercer corte.

## Arranque local

Necesitas Git, nvm y PostgreSQL en ejecución. La versión de Node de `.nvmrc`
sirve para ambos proyectos.

### Primera vez

Desde el directorio donde vas a guardar ambos repositorios:

```sh
git clone https://github.com/devilyoung25/parcial-iii-programacion-web.git frontend-angular
git clone https://github.com/devilyoung25/parcial-ii-programacion-web.git src
cd frontend-angular
nvm install
nvm use
npm ci
cd ../src
npm ci
cp -n .env.example .env
```

Ajusta `DB_USER` y `DB_PASS` en `.env` con tu usuario de PostgreSQL. Genera el
valor de `JWT_SECRET` con `openssl rand -hex 32` y define `DEMO_PASSWORD` con
una contraseña de prueba de 8 a 72 bytes. La configuración local usa
`DB_NAME=progra_web` y `PORT=3000`.

Crea la base vacía, importa el esquema y carga los datos una sola vez.
Estos comandos asumen el usuario por defecto de `psql` y el puerto `5432`.
Si tu configuración es distinta, pasa `-U` y `-p` con los valores de `.env`.

```sh
createdb -h 127.0.0.1 progra_web
psql -h 127.0.0.1 -d progra_web -v ON_ERROR_STOP=1 -f database.sql
npm run seed:demo
```

### Arranque habitual

En una terminal, desde `src`, con PostgreSQL iniciado:

```sh
npm run dev
```

En otra terminal, desde `frontend-angular`:

```sh
nvm use
npm start
```

Abre [localhost:4200](http://localhost:4200). Angular llama a
`http://127.0.0.1:3000/api`. La URL base está en
`src/environments/environment.local.ts`.

Para la demostración, usa `ana.torres@example.test` como administradora y
`luis.rojas@example.test` como usuario. Ambas cuentas usan el valor de
`DEMO_PASSWORD` con el que se cargaron los datos.

## Arquitectura

- `authentication/` recoge las credenciales. `AuthService` guarda el token y
  el usuario de la API en `sessionStorage`. El guard protege las rutas privadas y
  el interceptor añade el token Bearer a las peticiones a la API.
- `dashboard/` muestra el nombre y el rol devueltos por la API. `layout/`
  comparte la navegación y presenta las opciones correspondientes a cada rol.
- `pages/projects/` separa el listado, el formulario y el detalle.
  `ProjectsService` concentra las peticiones de proyectos y asignaciones.
  `UsersService` consulta los usuarios que la administradora puede asignar.
- En Express, el middleware verifica autenticación y permisos. Los
  controladores validan las entradas y los servicios aplican el alcance de
  cada cuenta. Sequelize consulta PostgreSQL. `usuarios_proyectos` guarda la
  relación entre usuarios y proyectos y evita asignaciones duplicadas.
- El detalle arma el estado de asignación consultando los proyectos de cada
  usuario mediante las rutas existentes. Esto hace una consulta por usuario
  al abrir el detalle.

## Recorrido del parcial final

1. Inicia sesión como Ana y muestra el Dashboard con el rol Administrador.
2. Crea un proyecto, encuéntralo en el listado, edítalo y abre su detalle.
3. Asigna a Luis y vuelve a abrir el detalle para ver el estado Asignado.
4. En otra sesión, inicia como Luis, muestra el rol Usuario y consulta el
   proyecto desde Mis proyectos.
5. Como Ana, retira a Luis. Comprueba que el proyecto desaparece de su sesión
   al recargar. Elimina el proyecto como Ana y revisa de nuevo el listado.
6. En el código, muestra el componente de detalle y la petición de
   `ProjectsService`. Señala la ruta y el servicio que guardan la asignación.

## Verificación

```sh
npm run build
npm test -- --watch=false --browsers=ChromeHeadless \
  --include=src/app/core/service/auth.service.spec.ts \
  --include=src/app/authentication/signin/signin.component.spec.ts \
  --include=src/app/dashboard/main/main.component.spec.ts
```

Estas pruebas cubren el contrato del login, el estado de sesión y los roles
que se muestran en el Dashboard.
