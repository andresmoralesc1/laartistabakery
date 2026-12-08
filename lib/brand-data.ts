import type { TenantMeta } from "@/components/tenant-layout";
import type { ProductItem } from "@/components/client-interactions";

export const BRAND_META: TenantMeta = {
  "title": "La Artista Bakery",
  "description": "Galletas estilo New York de 120g rellenas y torta húmeda Choco Milo",
  "avatarUrl": "/media/vendors/laartistabakery/avatar.webp",
  "whatsappPhone": "+573147224128",
  "email": "laartistabakery@gatocolectivo.com",
  "ciudad": "Ciudad Jardín, Cali",
  "subdomain": "laartistabakery",
  "customDomain": "laartistabakery.local",
  "briefAnswers": {
    "instagram": "@laartistabakery"
  }
};

export const BRAND_PRODUCTS: ProductItem[] = [
  {
    "id": "laartistabakery-1",
    "title": "Porción de Torta Artesanal Choco Milo con Fudge",
    "priceCents": 1000000,
    "slug": "porcion-de-torta-artesanal-choco-milo-con-fudge",
    "description": "Porción de Torta Artesanal Choco Milo con Fudge — $10.000 COP",
    "category": "Repostería de Autor & Galletas New York",
    "photos": [
      {
        "url": "/media/vendors/laartistabakery/cheesecake-artesanal.webp"
      }
    ]
  },
  {
    "id": "laartistabakery-2",
    "title": "Porción de Cheesecake Horneado con Frutos del Bosque",
    "priceCents": 1200000,
    "slug": "porcion-de-cheesecake-horneado-con-frutos-del-bosque",
    "description": "Porción de Cheesecake Horneado con Frutos del Bosque — $12.000 COP",
    "category": "Repostería de Autor & Galletas New York",
    "photos": [
      {
        "url": "/media/vendors/laartistabakery/galletas-new-york.webp"
      }
    ]
  },
  {
    "id": "laartistabakery-3",
    "title": "Galletas Artesanales Estilo New York Rellenas (120g)",
    "priceCents": 900000,
    "slug": "galletas-artesanales-estilo-new-york-rellenas-120g",
    "description": "Galletas Artesanales Estilo New York Rellenas (120g) — $9.000 COP",
    "category": "Repostería de Autor & Galletas New York",
    "photos": [
      {
        "url": "/media/vendors/laartistabakery/torta-choco-milo.webp"
      }
    ]
  }
];
