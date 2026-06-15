
# PokeCard Collector

Aplicación Full Stack inspirada en el universo Pokémon que permite coleccionar cartas, abrir sobres, gestionar mazos de batalla y compartirlos con otros usuarios mediante un sistema social de votaciones.

El proyecto está basado en los 151 Pokémon originales y utiliza datos obtenidos desde la PokeAPI.

---

# Características principales

## Autenticación

* Registro de usuarios.
* Inicio de sesión mediante JWT.
* Contraseñas protegidas con BCrypt.
* Sesión persistente.
* Logout seguro.

## Tienda de sobres

El usuario dispone de monedas virtuales para comprar sobres Pokémon.

Tipos de sobres disponibles:

| Sobre    | Precio      | Cartas    |
| -------- | ----------- | --------- |
| Básico   | 50 monedas  | 5 cartas  |
| Estándar | 100 monedas | 10 cartas |
| Premium  | 200 monedas | 15 cartas |

Características:

* Confirmación de compra.
* Control de saldo disponible.
* Recarga de monedas.
* Actualización automática del saldo.
* Apertura interactiva de sobres.

## Apertura de sobres

Las cartas se revelan una a una mediante un modal interactivo.

Incluye:

* Revelado progresivo.
* Barra de progreso.
* Visualización de rareza.
* Redirección automática a la colección al finalizar.

## Colección Pokémon

Pokédex completa con los 151 Pokémon originales.

Funcionalidades:

* Visualización de Pokémon obtenidos y no obtenidos.
* Pokémon no obtenidos mostrados como siluetas.
* Indicador de cantidad de copias.
* Barra de progreso de colección.
* Ordenación por:

    * ID
    * Nombre
    * Cantidad
* Orden ascendente y descendente.
* Filtro por tipo.
* Búsqueda por nombre o número de Pokédex.

## Detalle de Pokémon

Cada Pokémon dispone de una vista detallada con:

* Imagen.
* Número de Pokédex.
* Nombre.
* Tipos.
* HP.
* Ataque.
* Defensa.
* Velocidad.
* Altura.
* Peso.
* Experiencia base.
* Rareza.
* Descripción.
* Movimientos principales.

Características visuales:

* Fondo dinámico según tipo.
* Barras de estadísticas animadas.
* Efectos holográficos para cartas raras.
* Efecto 3D al mover el ratón.
* Colores según tipo Pokémon.

## Sistema de mazos

Cada usuario puede crear un mazo de hasta 6 Pokémon.

Funciones:

* Añadir cartas.
* Intercambiar posiciones.
* Eliminar cartas.
* Limpiar mazo completo.
* Guardado automático en backend.
* Control de copias disponibles.
* Mazo público o privado.

## Sistema social

Los usuarios pueden compartir sus mazos.

Incluye:

* Visualización de mazos públicos.
* Likes y dislikes.
* Cambio de voto.
* Eliminación de voto.
* Ordenación por:

    * Más votados
    * Más recientes
* Exclusión de mazos vacíos.
* Un usuario no puede votar su propio mazo.

## Sistema de monedas

* Saldo inicial de 500 monedas.
* Recarga manual.
* Descuento automático al comprar sobres.
* Actualización en tiempo real del saldo.

---

# Tecnologías utilizadas

## Frontend

* React
* Vite
* JavaScript
* Tailwind CSS
* Axios

## Backend

* Java
* Spring Boot
* Spring Security
* JWT
* BCrypt

## Base de datos

* PostgreSQL

## API Externa

* PokeAPI

---

# Arquitectura

```text
Frontend React
        │
        ▼
 REST API Spring Boot
        │
        ▼
     PostgreSQL
        │
        ▼
      PokeAPI
```

---

# Estructura del proyecto

```text
frontend/
│
├── assets/
├── components/
├── pages/
├── services/
└── App.jsx

backend/
│
├── config/
├── controller/
├── dto/
├── model/
├── repository/
├── security/
├── service/
└── Application.java
```

---

# Seguridad

* Autenticación basada en JWT.
* Contraseñas cifradas mediante BCrypt.
* Endpoints protegidos con Spring Security.
* Validación de usuarios autenticados.
* Protección frente a accesos no autorizados.

---

# Mejoras futuras

* Sistema de logros.
* Ranking de coleccionistas.
* Intercambio de cartas entre usuarios.
* Eventos especiales.
* Nuevos sobres temáticos.
* Animaciones avanzadas de apertura.
* Estadísticas globales de jugadores.



