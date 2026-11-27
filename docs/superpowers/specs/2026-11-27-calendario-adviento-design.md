# Calendario de adviento — diseño

## Intención

Crear un regalo digital para la pareja del usuario: un calendario cálido y cuidado donde cada día del 1 al 25 de diciembre revela una carta, una foto que evoque un recuerdo u otro detalle personal. Debe sentirse íntimo y especial, y funcionar bien en móvil.

## Objetivos

- Mostrar 25 tarjetas fechadas del 1 al 25 de diciembre.
- Antes de cada fecha, mantener su contenido oculto; al llegar esa fecha, permitir abrirlo. Los días ya disponibles siguen accesibles.
- Entregar cartas y fotos de manera clara y bonita, con una composición visual propia y responsive.
- Alojar la web en Vercel con el menor número de piezas posible.

## No objetivos

- No hace falta un sistema de cuentas: cualquier persona con el enlace podrá ver los regalos cuyo día ya llegó.
- No hace falta una base de datos ni un panel de administración en la primera versión.
- El usuario añadirá o cambiará las cartas y fotos editando archivos del proyecto y desplegando de nuevo.
- No hay requisito de proteger el contenido frente a quien inspeccione el código del servidor o la infraestructura de despliegue.

## Enfoques considerados

1. **Sitio estático con contenido en el navegador.** Es el camino más simple, pero el texto y las fotos futuros viajarían con la página y podrían inspeccionarse antes de su fecha.
2. **Contenido servido tras validar la fecha en Vercel (elegido).** La aplicación consulta la fecha en el servidor y sólo entrega el contenido de tarjetas ya desbloqueadas. Conserva las sorpresas futuras y no necesita base de datos; implica una ruta de servidor para el contenido y las imágenes.

Se eligió el segundo enfoque para que la regla de apertura se aplique al contenido real, no sólo al dibujo de la tarjeta.

## Diseño acordado y decisiones de implementación

- Propuesta técnica: Next.js desplegado en Vercel, por encajar con una web pequeña que combina interfaz y rutas de servidor.
- El servidor calcula la fecha en la zona `America/Mexico_City`. El día 1 abre el 1 de diciembre de 2026; el día 25 abre el 25 de diciembre de 2026. Si se visita antes de diciembre, todas las tarjetas permanecen cerradas.
- El contenido se mantiene en archivos del proyecto, sin almacenamiento externo. Una ruta de servidor valida el número y la fecha del día antes de devolver su carta o permitir servir su foto. Cada cambio de contenido requiere un nuevo despliegue.
- Las tarjetas anteriores a la fecha actual permanecen disponibles. Las futuras muestran un estado cerrado, sin revelar su texto ni las rutas de sus fotos.
- Dirección visual acordada: minimalista, navideña y romántica, con marfil cálido, rojo cereza oscuro, verde pino y acentos dorados discretos; corazones y detalles de invierno aparecen como adornos pequeños.
- El calendario usa un bento grid de tarjetas rectangulares con varios tamaños y una composición editorial, no una cuadrícula de casillas uniformes. En móvil conserva los tamaños relativos en una cuadrícula compacta y fácil de recorrer.
- Las animaciones son sutiles: entrada inicial del título, respuesta al hover/press y transición al abrir una carta. Se desactivan los movimientos no esenciales con `prefers-reduced-motion`.
- La tarjeta abierta da protagonismo a la carta y a la foto si existe, con controles accesibles. No se inventan recuerdos, nombres, citas ni fotos; los espacios personales se añaden desde los archivos del proyecto.

## Material pendiente

- El usuario todavía no ha entregado las fotos ni las cartas reales; la implementación debe dejar un lugar claro para añadirlas en los archivos del proyecto.

## Llamadas del constructor

- El constructor puede decidir la estructura de componentes, la ruta y formato concretos del contenido, la animación sutil, y la implementación accesible de la cuadrícula y del lector de cartas.
- El constructor debe mostrar estados claros para días cerrados, días disponibles, tarjeta abierta y errores al cargar contenido.
- No debe añadir autenticación, base de datos, CMS, telemetría ni dependencias de animación si una solución incluida en Next.js/CSS cubre lo necesario.
