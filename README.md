# Campus Hub Students Microservice

Microservicio TCP de NestJS para el CRUD de estudiantes. Tiene base de datos Postgres propia, por lo que mantiene independencia de datos frente al resto de microservicios.

## Responsabilidad

- Crear, listar, consultar, actualizar y eliminar estudiantes.
- Garantizar unicidad de `email` y `dni`.
- Responder al gateway con errores RPC normalizados.
- Persistir datos en Postgres aislado.

## Stack

- NestJS 11
- `@nestjs/microservices` con transporte TCP
- TypeORM
- PostgreSQL
- Docker multi-stage

## Variables de entorno

| Variable | Valor por defecto | Uso |
| --- | --- | --- |
| `STUDENTS_HOST` | `0.0.0.0` | Host TCP |
| `STUDENTS_PORT` | `3011` | Puerto TCP |
| `DB_HOST` | `localhost` | Host de Postgres |
| `DB_PORT` | `5432` | Puerto de Postgres |
| `DB_USER` | `students_user` | Usuario de base de datos |
| `DB_PASSWORD` | `students_password` | Password de base de datos |
| `DB_NAME` | `students_db` | Nombre de base de datos |
| `DB_SYNCHRONIZE` | `true` | Sincroniza esquema para desarrollo |

## Ejecucion local

```bash
npm install
npm run start:dev
```

En arquitectura completa se arranca desde `campus-hub-infra` con Docker Compose.

## Contratos TCP

| Comando | Payload | Descripcion |
| --- | --- | --- |
| `students.findAll` | `{}` | Lista estudiantes |
| `students.create` | `CreateStudentDto` | Crea estudiante |
| `students.findOne` | `{ "id": "uuid" }` | Obtiene estudiante |
| `students.update` | `{ "id": "uuid", "dto": UpdateStudentDto }` | Actualiza estudiante |
| `students.remove` | `{ "id": "uuid" }` | Elimina estudiante |

## Calidad

```bash
npm run typecheck
npm run build
```

## Autor

Practica desarrollada para U.T.5 - Actividad 2, arquitectura de gateway con microservicios NestJS.
