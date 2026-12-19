# Puiko Ultimat 0.9.7 · Prueba

[Cinco botones, acciones y pantalla completa (en francés)](BUTTONS.md)

[Descargar ZIP](https://raw.githubusercontent.com/Inter-Raptor/PikoUltimateHA/test-0.9.7/downloads/Puiko-Ultimat-0.9.7-test.zip)

Haz una copia de seguridad de Home Assistant. Extrae el ZIP y copia pikoultimateha en /config/custom_components, reemplazando la versión anterior. Conserva la integración. Reinicia Home Assistant. Si es la primera vez, añade Puiko Ultimat en Ajustes → Dispositivos y servicios. Para tu tarjeta, actualiza el módulo JavaScript a `/puiko-ultimat-assets/pikoultimateha.js?v=097` y recarga la página.

En Animal → Langue elige Español y guarda con Enregistrer. Parte de la administración sigue en francés. Abre el regalo para usar o guardar el traje. En ☰ puedes cambiar de ropa o quitar una prenda con la primera casilla.

En **Vida del juego**, elige el ritmo ×5 (cinco años), ×1 (un año) o ×10 (diez años). Puedes pausar el crecimiento o fijar una edad. **Desbloquear todo** permite usar los 314 objetos con un atuendo independiente. Desactiva los regalos progresivos para detener el calendario sin perder los paquetes. La tienda y el diario se muestran por separado. El diario está oculto por defecto. Guarda los cambios.

Abre un regalo o toca una prenda para verla en Puiko antes de equiparla. [Vista previa](try-on.png)

Para actualizar desde 0.8.0, conserva la integración y cambia la dirección del módulo de ?v=080 a ?v=097. La colección empieza con la actualización. Para quitar la tarjeta basta con eliminarla del panel. Si eliminas la integración perderás el progreso. Haz antes una copia de seguridad completa.

En **Vida del juego**, cambia el nombre y el idioma y guarda los cambios. Cada objeto tiene un nombre corto. Al final de los ajustes puedes proponer una idea o informar de un error en GitHub. Las publicaciones son públicas.

En cada regla, abre **Opciones avanzadas** para configurar los cambios de estado, los ciclos, los mensajes y el calendario. [Ejemplos YAML y guía en francés](RULES.md)
