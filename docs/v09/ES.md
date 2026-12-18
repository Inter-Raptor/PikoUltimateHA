# Puiko Ultimat 0.9.3 · Prueba

[Descargar ZIP](https://raw.githubusercontent.com/Inter-Raptor/PikoUltimateHA/test-0.9.3/downloads/Puiko-Ultimat-0.9.3-test.zip)

Haz una copia de seguridad de Home Assistant. Extrae el ZIP y copia pikoultimateha en /config/custom_components, reemplazando la versión anterior. Conserva la integración. Reinicia Home Assistant. Si es la primera vez, añade Puiko Ultimat en Ajustes → Dispositivos y servicios. Para tu tarjeta, actualiza el módulo JavaScript a `/puiko-ultimat-assets/pikoultimateha.js?v=093` y recarga la página.

En Animal → Langue elige Español y guarda con Enregistrer. Parte de la administración sigue en francés. Abre el regalo para usar o guardar el traje. En ☰ puedes cambiar de ropa o quitar una prenda con la primera casilla.

En **Mascota → Ritmo de progreso**, elige ×5 (normal, cinco años), ×1 (un año), ×10 (diez años) o Libre. Guarda los ajustes. Las 53 etapas cambian cada 35, 7 o 70 días respectivamente. Hay 6 objetos iniciales y 308 regalos, incluidas 100 variantes de color nuevas. Libre permite usar los 314 objetos y conserva un atuendo independiente. El reloj sigue en marcha. En YAML usa `gift_speed: 5` y `unlock_all: false` en puiko → animal. Para pausar, desactiva el crecimiento y elige −1. Las actualizaciones mantienen el ritmo anterior.

Para actualizar desde 0.8.0, conserva la integración y cambia la dirección del módulo de ?v=080 a ?v=093. La colección empieza con la actualización. Para quitar la tarjeta basta con eliminarla del panel. Si eliminas la integración perderás el progreso. Haz antes una copia de seguridad completa.
