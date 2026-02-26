# SneakersStore — Guía de Personalización

Landing page de venta de zapatillas por WhatsApp, 100% estática (HTML + CSS + JS).

---

## 📞 Cambiar número de WhatsApp

Abrí `script.js` y modificá la primera constante:

```js
const WA_NUMBER = "5491100000000"; // ← Tu número aquí (sin + ni espacios)
```

Ejemplo para Argentina: `5491155667788` → código país (54) + código área sin 0 (11) + número (55667788).

---

## 🛒 Agregar / Modificar productos

En `script.js`, editá el array `products`. Cada producto tiene esta estructura:

```js
{
  id: 7,                          // Número único, no repetir
  name: "Nombre del modelo",
  category: "lifestyle",          // Opciones: "lifestyle" | "running" | "basketball"
  price: 89990,                   // Precio en pesos (sin puntos ni $)
  originalPrice: 119990,          // Precio tachado. Ponés null si no hay descuento
  image: "images/product_7.png",  // Ruta a la imagen
  stock: 5,                       // Número de unidades disponibles (0 = sin stock)
  badge: "NUEVO",                 // Etiqueta sobre la imagen. Puede ser null
  sizes: ["38","39","40","41"],    // Talles disponibles para mostrar en el modal
  description: "Descripción...",  // Texto largo que aparece en el modal
}
```

---

## 📦 Sistema de stock automático

El estado se calcula solo según el campo `stock`:

| Valor         | Estado que muestra           | Color    |
|---------------|------------------------------|----------|
| `0`           | **SIN STOCK** (botón off)    | 🔴 Rojo  |
| `1`           | Última unidad                | 🟠 Naranja |
| `2` – `3`     | Solo X disponibles           | 🟡 Amarillo |
| `4` o más     | Disponible (X)               | 🟢 Verde |

---

## 🖼️ Subir nuevas imágenes

1. Copiá tus imágenes a la carpeta `images/`.
2. Formatos soportados: `.png`, `.jpg`, `.webp`.
3. Recomendado: fondo blanco o transparente, relación 4:3.
4. Referenciá la imagen en el producto: `image: "images/tu-imagen.png"`.

---

## ➕ Agregar categorías al filtro

En `index.html`, dentro de `<div class="filter-tabs">`:

```html
<button class="filter-tab" data-filter="casual">Casual</button>
```

Y en cada producto de `script.js`, usá ese mismo valor en `category: "casual"`.

---

## 🎨 Cambiar colores

En `styles.css`, editá las variables al inicio:

```css
:root {
  --red:   #E8000D;  /* Color de acento principal */
  --black: #0a0a0a;  /* Fondo base */
}
```

---

## 🚀 Cómo publicar

Esta web es 100% estática. Podés subirla a:
- **GitHub Pages** (gratuito)
- **Netlify** (gratuito, drag & drop de carpeta)
- **Vercel** (gratuito)
- Cualquier hosting con soporte de archivos estáticos
