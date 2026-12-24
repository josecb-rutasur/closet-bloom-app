# Requerimientos de Closet Bloom

Closet Bloom es una tienda de catálogo de ropa. Las clientas ven las prendas y consultan por WhatsApp; la administradora gestiona el catálogo desde un panel.

**Problema:** a las clientas les cuesta encontrar una prenda que se ajuste a lo que buscan y a su presupuesto, y consultan por WhatsApp sin la información completa.

**Sprint goal del Sprint 1:** que una clienta encuentre prendas dentro de su presupuesto sin tener que preguntar por WhatsApp.

## RF-01 Buscar prendas sin importar tildes ni mayúsculas

Épica: Encontrar prendas · Story points: 2

Como clienta, quiero buscar una prenda sin preocuparme por tildes ni mayúsculas, para encontrarla aunque escriba rápido desde el celular.

Criterios de aceptación:
1. Dado que existe la prenda "Pantalón de lino", cuando busco "pantalon", entonces la prenda aparece en los resultados.
2. Dado que existe la prenda "Vestido floral", cuando busco "VESTIDO" con espacios, entonces la prenda aparece en los resultados.
3. Dado que ninguna prenda contiene "casaca", cuando busco "casaca", entonces veo el mensaje de que no hay resultados.

## RF-02 Ver cuánto ahorro en una prenda con descuento

Épica: Decidir y consultar · Story points: 1

Como clienta, quiero ver en la ficha cuántos soles ahorro, para decidir si me conviene la oferta.

Criterios de aceptación:
1. Dado que una prenda de S/ 89.90 con 20% de descuento, cuando abro su ficha, entonces veo "Ahorras S/ 17.98".
2. Dado que una prenda sin descuento, cuando abro su ficha, entonces no veo ningún mensaje de ahorro.

## RF-03 Ordenar el catálogo por precio

Épica: Encontrar prendas · Story points: 3

Como clienta, quiero ordenar las prendas por precio, para ver primero las que se ajustan a mi presupuesto.

Criterios de aceptación:
1. Dado que hay prendas con y sin descuento, cuando elijo "Precio: menor a mayor", entonces se ordenan por su precio final, con el descuento aplicado.
2. Dado que hay prendas con y sin descuento, cuando elijo "Precio: mayor a menor", entonces la de mayor precio final aparece primero.
3. Dado que no elegí ningún orden, cuando abro el catálogo, entonces se conserva el orden de más recientes.

## RF-04 Ocultar las prendas agotadas

Épica: Encontrar prendas · Story points: 2

Como clienta, quiero ocultar las prendas agotadas, para ver solo lo que puedo comprar.

Criterios de aceptación:
1. Dado que hay prendas agotadas en el catálogo, cuando activo "Solo disponibles", entonces las agotadas dejan de mostrarse.
2. Dado que activé "Solo disponibles", cuando lo desactivo, entonces las agotadas vuelven a mostrarse.

## RF-05 Consultar por WhatsApp con la talla elegida

Épica: Decidir y consultar · Story points: 3

Como clienta, quiero elegir mi talla antes de consultar, para que me confirmen la disponibilidad sin más preguntas.

Criterios de aceptación:
1. Dado que estoy en la ficha de una prenda con talla M, cuando elijo M y consulto por WhatsApp, entonces el mensaje incluye "Talla: M".
2. Dado que no elegí talla, cuando consulto por WhatsApp, entonces el mensaje se envía sin la línea de talla.

## RF-06 Filtrar prendas por color

Épica: Encontrar prendas · Story points: 3

Como clienta, quiero filtrar el catálogo por color, para encontrar prendas que combinen con las mías.

Criterios de aceptación:
1. Dado que hay prendas en color Beige, cuando elijo el filtro Beige, entonces solo veo prendas disponibles en Beige.
2. Dado que tengo activo un filtro de color, cuando elijo "Todo", entonces vuelvo a ver todas las prendas.

## RF-07 Filtrar prendas por rango de precio

Épica: Encontrar prendas · Story points: 3

Como clienta, quiero indicar un precio mínimo y máximo, para ver solo prendas dentro de mi presupuesto.

Criterios de aceptación:
1. Dado que indico de S/ 50 a S/ 100, cuando aplico el filtro, entonces solo veo prendas cuyo precio final está en ese rango.
2. Dado que indico un mínimo mayor que el máximo, cuando aplico el filtro, entonces veo un aviso y el filtro no se aplica.

## RF-08 Guardar prendas favoritas

Épica: Decidir y consultar · Story points: 5

Como clienta, quiero marcar prendas como favoritas, para compararlas después antes de consultar.

Criterios de aceptación:
1. Dado que estoy viendo el catálogo, cuando marco una prenda como favorita, entonces aparece en mi lista de favoritas.
2. Dado que tengo favoritas guardadas, cuando cierro y vuelvo a abrir la tienda en el mismo navegador, entonces mis favoritas siguen guardadas.

## Tasks técnicas

- **Configurar el CI con GitHub Actions:** Ejecutar los tests en cada PR hacia main y en cada push a main.
- **Documentar los acuerdos de trabajo:** Crear docs/acuerdos-de-trabajo.md con workflow, Definition of Done, convenciones, backlog y métricas.
- **Actualizar Next.js a una versión 14.2 con parches de seguridad:** El panel /admin se protege desde middleware.js y la versión 14.2.5 es anterior al parche 14.2.25 de CVE-2025-29927 (omisión de la autorización en middleware). Verificar que /admin siga redirigiendo al login sin sesión.
