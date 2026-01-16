
#  Documentación de Tools del Agente

Este documento resume las herramientas (tools) utilizadas por el agente de RRHH, indicando su función, parámetros esperados y si están correctamente conectadas a la base de datos mediante los endpoints reales.

---

## 1. `identificar_usuario`

* **Función:** Busca un usuario a partir de su nombre.
* **Input esperado:**
  `{"nombre": "Juan", "remitente_id": "emp_10"}`
* **Comportamiento:**

  * Busca coincidencias por nombre.
  * Si hay varias coincidencias, intenta desambiguar con el equipo o jefe del remitente.
* **Endpoint(s) utilizados:**

  * `GET /empleados/nombre/{nombre}`
  * `GET /empleados/{id}`
  * `GET /empleados/{usuario_id}/equipo`
  * `GET /empleados/{id}/jefe`
*  **Estado:** Conectada

---

##  2. `identificar_jefe`

* **Función:** Devuelve el ID del jefe del equipo al que pertenece un empleado.
* **Input esperado:** ID del empleado.
* **Endpoint requerido:**

  * `GET /empleados/{id}/jefe`
*  **Estado:** Conectada

---

##  3. `identificar_equipo`

* **Función:** Devuelve el ID de un equipo dado su nombre.
* **Input esperado:** Nombre del equipo (ej. "Equipo Beta").
* **Endpoint utilizado:**

  * `GET /equipos/nombre/{nombre}` → se obtiene el equipo
*  **Estado:** conectada

---

##  4. `equipos_de_usuario`

* **Función:** Devuelve una lista de equipos (por ID) donde trabajó un usuario.
* **Input esperado:** ID de empleado
* **Endpoint utilizado:**

  * `GET /empleados/{id}` → se obtiene el campo `equipos`
*  **Estado:** Conectada

---

##  5. `equipo_actual_de_usuario`

* **Función:** Devuelve el equipo activo del empleado.
* **Input esperado:** ID del empleado.
* **Endpoint utilizado:**

  * `GET /empleados/{usuario_id}/equipo` que devuelva el equipo activo.
*  **Estado:** conectada

---

##  6. `identificar_nombre_equipo`

* **Función:** Devuelve el nombre legible de un equipo, dado su ID.
* **Input esperado:** ID de equipo (ej. "Equipo_4").
* **Endpoint utilizado:**

  * `GET /equipos/{id}`
*  **Estado:** Conectada

---

##  7. `historial_colaboracion`

* **Función:** Devuelve los equipos donde dos empleados hayan trabajado juntos.
* **Input esperado:**
  `{"emisor_id": "emp_10", "destinatario_id": "emp_14"}`
* **Endpoints utilizados:**

  * `GET /empleados/{id}` → para obtener equipos
*  **Estado:** Conectada

---

##  8. `obtener_temperatura_emocional_equipo`

* **Función:** Analiza el clima laboral de un equipo a partir de:

  * Quejas entre miembros
  * Relaciones registradas
  * Interacciones y emociones detectadas
* **Input esperado:** ID del equipo
* **Endpoints utilizados:**

  * `GET /equipos/{id}`
  * `GET /quejas/{id1}/{id2}`
  * `GET /relaciones/{id1}/{id2}`
  * `GET /conversaciones/{id1}/{id2}`
*  **Estado:** Conectada 

---

## 9. `obtener_interacciones_usuario`
* **Función:**  Devuelve conversaciones iniciadas por un usuario, incluyendo emociones y temas.
* **Input esperado:** ID del usuario
* **Endpoint usado:**

  * `GET /conversaciones/usuario/{id}`
* **Estado:** Conectada

---

## 10. `interacciones_entre_usuarios`
* **Función:** Devuelve conversaciones entre dos empleados.
* **Input esperado:**
 ` { "emisor_id": "emp_10", "destinatario_id": "emp_11" }`
* **Endpoint usado:**

   * `GET /conversaciones/usuario/{id1}/{id2}`
* **Estado:** Conectada

---

## 11. `interacciones_en_equipo`
* **Función:** Muestra todas las interacciones entre un empleado y su equipo.
* **Input esperado:**
 `{ "remitente_id": "emp_10", "equipo_id": "Equipo_4" }`
* **Endpoint necesario:**

   * `GET /conversaciones/usuario/{id1}/{id2}` para cada miembro
* **Estado:** Conectada

---

## TOOLS PENDIENTES DE ENDPOINTS

| Tool                                 | Endpoint sin probar                         |
| ------------------------------------ | ------------------------------------------- |
| `extract_and_process_complaint_tool` | `POST /quejas` (guardar queja estructurada) |
| `persistir_conversacion_tool`        | `POST /conversations`(guardar conversacion) |

 * `POST /quejas` no me toma el id con el que creo la queja
 * tendriamos que agregar una funcion que de la cantidad de quejas

 * `POST /conversations`  se necesita uno que sea para las conversaciones del agente.
 * `PATCH /conversations/{id_conversation}/add_tema_y_emociones` -->  para agregar temas y emociones a una conversacion
   
   

---

## ¿Qué Falta?

* [ ] Verificar que las tool para persistir la informacion.
* [ ] Testear nuevamente con casos reales cargados desde Firebase.
