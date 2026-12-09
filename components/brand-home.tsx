'use client';

import React, { useCallback, useState } from 'react';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import HeroSection41, {
  type MenuData,
  type NavigationSection,
} from '@/components/ui/shadcn-studio-hero-section-41';
import { cn, formatCOP } from '@/lib/utils';
import {
  TenantShell,
  whatsappLinkFor,
  type TenantMeta,
} from './tenant-layout';
import { type ProductItem } from './client-interactions';

interface LaArtistaBakeryBespokeHomeProps {
  meta: TenantMeta;
  products?: ProductItem[];
}

const HERO_NAVIGATION: NavigationSection[] = [
  { title: 'El Obrador', href: '#obrador' },
  { title: 'Vitrina', href: '#catalogo' },
  { title: 'Cajas de Regalo', href: '#regalos' },
  { title: 'Entregas', href: '#contacto' },
];

const HERO_MENU_DATA: MenuData[] = [
  {
    id: 1,
    title: 'Galletas New York (120g)',
    priceLabel: '$9.000 COP',
    img: '/media/vendors/laartistabakery/galletas-new-york.webp',
    imgAlt: 'Galletas artesanales estilo New York de 120g rellenas con chocolate semiamargo',
    userName: 'Camila Restrepo',
    userLocation: 'Ciudad Jardín, Cali',
    userComment:
      'Llegaron tibias y con el centro de chocolate completamente fundido. Las mejores galletas New York de Cali.',
  },
  {
    id: 2,
    title: 'Torta Húmeda Choco Milo',
    priceLabel: '$10.000 COP',
    img: '/media/vendors/laartistabakery/torta-choco-milo.webp',
    imgAlt: 'Porción de torta húmeda artesanal Choco Milo cubierta con fudge espeso de cacao',
    userName: 'Mateo Londoño',
    userLocation: 'Granada, Cali',
    userComment:
      'El fudge de Milo artesanal tiene el punto exacto de cacao sin empalagar. Ya la pedimos para tres cumpleaños en casa.',
  },
  {
    id: 3,
    title: 'Cheesecake Frutos del Bosque',
    priceLabel: '$12.000 COP',
    img: '/media/vendors/laartistabakery/cheesecake-artesanal.webp',
    imgAlt: 'Porción de cheesecake horneado al baño María con mermelada rústica de frutos del bosque',
    userName: 'Valentina Arias',
    userLocation: 'San Fernando, Cali',
    userComment:
      'Cremoso, suave y con mermelada real de moras y arándanos. Se nota la mantequilla pura en cada bocado.',
  },
  {
    id: 4,
    title: 'Caja Surtida del Obrador',
    priceLabel: 'Desde $34.000 COP',
    img: '/media/editorial/gourmet-bakery.webp',
    imgAlt: 'Amasado artesanal con mantequilla pura en el obrador de La Artista Bakery en Cali',
    userName: 'Andrés Caicedo',
    userLocation: 'Santa Rita, Cali',
    userComment:
      'Pedí una caja de regalo con dedicatoria caligrafiada y llegó el mismo día impecable. Un detalle inolvidable.',
  },
];

const BAKERY_HIGHLIGHTS = [
  {
    id: 'cookies',
    number: '01',
    name: 'Galletas New York',
    meta: '120g · Mantequilla pura y cacao al 60%',
    priceLabel: '$9.000 COP',
    img: '/media/vendors/laartistabakery/galletas-new-york.webp',
    desc: 'Bordes crocantes y centro fundente melcochudo, cargadas con trozos generosos de chocolate semiamargo y nueces ligeramente tostadas.',
    ritual: 'Calienta 15 segundos en microondas o 3 minutos en horno tibio para revivir el centro derretido.',
  },
  {
    id: 'torta',
    number: '02',
    name: 'Torta Húmeda Choco Milo',
    meta: 'Porción generosa · Fudge artesanal de cacao',
    priceLabel: '$10.000 COP',
    img: '/media/vendors/laartistabakery/torta-choco-milo.webp',
    desc: 'Bizcocho aireado y húmedo de cacao oscuro, bañado en una reducción espesa de Milo artesanal equilibrada para no empalagar.',
    ritual: 'Acompáñala con un café filtrado de origen vallecaucano o un vaso frío de leche.',
  },
  {
    id: 'cheesecake',
    number: '03',
    name: 'Cheesecake Frutos del Bosque',
    meta: 'Horneado al baño María · Compota natural',
    priceLabel: '$12.000 COP',
    img: '/media/vendors/laartistabakery/cheesecake-artesanal.webp',
    desc: 'Base crocante de galleta dorada en mantequilla, crema de queso horneada lentamente y mermelada rústica de moras y arándanos.',
    ritual: 'Sírvelo frío tras reposar 10 minutos fuera de la nevera para su textura más sedosa.',
  },
];

export function LaArtistaBakeryBespokeHome({ meta, products = [] }: LaArtistaBakeryBespokeHomeProps) {
  const [selectedItem, setSelectedItem] = useState(BAKERY_HIGHLIGHTS[0]);
  const basePath = meta.customDomain ? '' : `/${meta.subdomain}`;

  const ctaWaUrl = whatsappLinkFor(meta, {
    customMessage: `¡Hola La Artista Bakery! Quisiera encargar postres horneados para hoy (${selectedItem.name}).`,
  });

  const selectedWaUrl = whatsappLinkFor(meta, {
    customMessage: `¡Hola La Artista Bakery! Quiero pedir "${selectedItem.name}" (${selectedItem.priceLabel}).`,
  });

  const handleHeroSlideChange = useCallback((index: number) => {
    if (index < BAKERY_HIGHLIGHTS.length) {
      setSelectedItem(BAKERY_HIGHLIGHTS[index]);
    }
  }, []);

  return (
    <TenantShell
      meta={meta}
      currentPath={basePath || '/'}
      hideHeader
      hideFooter
      hideFloatingWhatsApp
    >
      {/* 1. EDITORIAL HERO & MODERN HEADER */}
      <HeroSection41
        brandName={meta.title}
        brandHref="#inicio"
        kicker={`${meta.ciudad || 'Ciudad Jardín, Cali'} · Obrador artesanal horneado cada mañana`}
        navigationData={HERO_NAVIGATION}
        menudata={HERO_MENU_DATA}
        headerCtaLabel="Pedir hoy"
        headerCtaHref={ctaWaUrl || '#catalogo'}
        headerCtaExternal={Boolean(ctaWaUrl)}
        heading={
          <>
            Mantequilla pura, cacao de origen y{' '}
            <span className="font-normal italic text-[#9A4A24]">
              centros fundentes.
            </span>
          </>
        }
        description="Sin premezclas de caja ni conservantes. Cada mañana horneamos en lotes pequeños galletas estilo New York de 120g, torta húmeda de Choco Milo y cheesecake artesanal."
        primaryCtaLabel="Pedir horneado del día"
        primaryCtaHref={ctaWaUrl || '#catalogo'}
        primaryCtaExternal={Boolean(ctaWaUrl)}
        secondaryCtaLabel="Explorar la vitrina"
        secondaryCtaHref="#catalogo"
        onSlideChange={handleHeroSlideChange}
      />

      {/* 2. EDITORIAL TASTING SHEET — EL OBRADOR */}
      <section
        id="obrador"
        className="border-b border-[#1B1613]/10 bg-white py-14 sm:py-24 lg:py-28 text-[#1B1613]"
      >
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="mb-10 sm:mb-14 flex flex-col justify-between gap-4 border-b border-[#1B1613]/10 pb-6 sm:pb-8 md:flex-row md:items-end">
            <div className="max-w-xl">
              <p className="text-[13px] font-medium text-[#9A4A24]">
                Recetas de la casa
              </p>
              <h2 className="mt-2 font-display text-2xl sm:text-4xl font-medium tracking-[-0.02em] text-balance text-[#1B1613]">
                Tres especialidades, horneadas sin atajos.
              </h2>
            </div>
            <p className="max-w-sm text-sm leading-relaxed text-[#5C5048]">
              Elige una creación para ver sus notas de sabor, textura y la forma ideal de disfrutarla en casa.
            </p>
          </div>

          <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-16">
            {/* Left: Interactive Numbered Menu Index (with inline expansion on mobile) */}
            <div className="lg:col-span-6">
              <div className="divide-y divide-[#1B1613]/10 border-t border-b border-[#1B1613]/10">
                {BAKERY_HIGHLIGHTS.map((item) => {
                  const isSelected = selectedItem.id === item.id;
                  const itemWaUrl = whatsappLinkFor(meta, {
                    customMessage: `¡Hola La Artista Bakery! Quiero pedir "${item.name}" (${item.priceLabel}).`,
                  });

                  return (
                    <div key={item.id}>
                      <button
                        type="button"
                        onClick={() => setSelectedItem(item)}
                        aria-expanded={isSelected}
                        aria-pressed={isSelected}
                        className={cn(
                          'group flex min-h-16 w-full cursor-pointer items-start justify-between gap-3 sm:gap-6 py-5 sm:py-6 text-left transition-colors outline-none focus-visible:ring-2 focus-visible:ring-[#9A4A24]/40',
                          isSelected
                            ? 'text-[#1B1613]'
                            : 'text-[#6B5E55] hover:text-[#1B1613]'
                        )}
                      >
                        <div className="flex items-baseline gap-3 sm:gap-4 min-w-0">
                          <span
                            className={cn(
                              'font-mono text-xs tabular-nums transition-colors shrink-0',
                              isSelected ? 'text-[#9A4A24] font-semibold' : 'text-[#6B5E55]'
                            )}
                          >
                            {item.number}
                          </span>
                          <div className="min-w-0">
                            <h3 className="font-display text-lg sm:text-2xl font-medium tracking-[-0.015em]">
                              {item.name}
                            </h3>
                            <p className="mt-1 text-xs text-[#6B5E55]">
                              {item.meta}
                            </p>
                          </div>
                        </div>

                        <div className="flex shrink-0 items-center gap-2 sm:gap-3 pt-0.5 sm:pt-1">
                          <span className="font-mono text-xs font-medium text-[#1B1613] tabular-nums">
                            {item.priceLabel}
                          </span>
                          <ArrowRight
                            className={cn(
                              'size-4 transition-transform duration-200',
                              isSelected
                                ? 'rotate-90 lg:rotate-0 lg:translate-x-0.5 text-[#9A4A24]'
                                : 'text-[#6B5E55] group-hover:translate-x-0.5 group-hover:text-[#1B1613]'
                            )}
                          />
                        </div>
                      </button>

                      {/* Inline Mobile Tasting Note (immediate feedback on tap) */}
                      {isSelected && (
                        <div className="pb-6 pt-1 lg:hidden">
                          <div className="rounded-2xl bg-[#F8F5F0] p-4 ring-1 ring-[#1B1613]/8">
                            <div className="flex items-center gap-4">
                              <div className="size-20 shrink-0 overflow-hidden rounded-xl bg-[#EFEAE2] ring-1 ring-[#1B1613]/8">
                                {/* eslint-disable-next-line @next/next/no-img-element */}
                                <img
                                  src={item.img}
                                  alt={item.name}
                                  className="h-full w-full object-cover"
                                />
                              </div>
                              <p className="text-sm leading-relaxed text-[#5C5048]">
                                {item.desc}
                              </p>
                            </div>
                            <div className="mt-4 border-t border-[#1B1613]/10 pt-3.5">
                              <p className="text-xs font-medium text-[#1B1613]">
                                Sugerencia al servir
                              </p>
                              <p className="mt-1 text-xs leading-relaxed text-[#5C5048]">
                                {item.ritual}
                              </p>
                            </div>
                            <a
                              href={itemWaUrl || '#catalogo'}
                              target={itemWaUrl ? '_blank' : undefined}
                              rel={itemWaUrl ? 'noopener noreferrer' : undefined}
                              className="mt-4 inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-full bg-[#1B1613] px-5 text-xs font-medium text-[#F8F5F0] transition-colors active:bg-[#9A4A24]"
                            >
                              <span>Encargar {item.name} por WhatsApp</span>
                              <ArrowUpRight className="size-3.5" />
                            </a>
                          </div>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Right: Desktop Side-by-Side Tactile Tasting Note Feature */}
            <div className="hidden lg:block lg:col-span-6">
              <div className="grid grid-cols-1 gap-6 sm:grid-cols-12 sm:items-center">
                <div className="sm:col-span-5">
                  <div className="overflow-hidden rounded-xl bg-[#EFEAE2] ring-1 ring-[#1B1613]/8">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={selectedItem.img}
                      alt={selectedItem.name}
                      className="aspect-[4/5] w-full object-cover transition-transform duration-500"
                    />
                  </div>
                </div>

                <div className="flex flex-col justify-between gap-5 sm:col-span-7">
                  <div>
                    <p className="font-mono text-xs text-[#9A4A24]">
                      Nota del obrador · {selectedItem.number}
                    </p>
                    <h3 className="mt-2 font-display text-2xl font-medium tracking-[-0.015em] text-[#1B1613]">
                      {selectedItem.name}
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-[#5C5048]">
                      {selectedItem.desc}
                    </p>
                  </div>

                  <div className="border-t border-[#1B1613]/10 pt-4">
                    <p className="text-xs font-medium text-[#1B1613]">
                      Sugerencia al servir
                    </p>
                    <p className="mt-1 text-sm leading-relaxed text-[#5C5048]">
                      {selectedItem.ritual}
                    </p>
                  </div>

                  <a
                    href={selectedWaUrl || '#catalogo'}
                    target={selectedWaUrl ? '_blank' : undefined}
                    rel={selectedWaUrl ? 'noopener noreferrer' : undefined}
                    className="group inline-flex min-h-11 w-fit items-center gap-2 text-sm font-medium text-[#1B1613] transition-colors hover:text-[#9A4A24]"
                  >
                    <span className="link-underline">
                      Encargar {selectedItem.name} por WhatsApp
                    </span>
                    <ArrowUpRight className="size-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. VITRINA DEL DÍA — CLEAN EDITORIAL PRODUCT GRID */}
      <section
        id="catalogo"
        className="border-b border-[#1B1613]/10 bg-[#F8F5F0] py-14 sm:py-24 lg:py-28 text-[#1B1613]"
      >
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="mb-10 sm:mb-14 flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
            <div>
              <p className="text-[13px] font-medium text-[#9A4A24]">
                Vitrina de hoy
              </p>
              <h2 className="mt-2 font-display text-2xl sm:text-4xl font-medium tracking-[-0.02em] text-[#1B1613]">
                Recién salido del horno
              </h2>
              <p className="mt-2 max-w-lg text-sm leading-relaxed text-[#5C5048]">
                Cada pedido viaja en empaque rígido protector para llegar intacto a tu mesa en Cali.
              </p>
            </div>
            <a
              href={ctaWaUrl || '#regalos'}
              target={ctaWaUrl ? '_blank' : undefined}
              rel={ctaWaUrl ? 'noopener noreferrer' : undefined}
              className="group inline-flex min-h-11 w-fit items-center gap-1.5 text-sm font-medium text-[#1B1613] hover:text-[#9A4A24] transition-colors whitespace-nowrap"
            >
              <span className="link-underline">Consultar disponibilidad hoy</span>
              <ArrowUpRight className="size-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>
          </div>

          <div className="grid grid-cols-1 gap-x-8 gap-y-10 sm:gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
            {products.slice(0, 6).map((prod) => {
              const photo =
                prod.photos?.[0]?.url ||
                meta.avatarUrl ||
                '/media/vendors/laartistabakery/galletas-new-york.webp';
              const prodWaUrl = whatsappLinkFor(meta, {
                customMessage: `¡Hola La Artista Bakery! Quiero pedir "${prod.title}".`,
              });

              return (
                <article
                  key={prod.id}
                  className="group flex flex-col justify-between"
                >
                  <div>
                    <div className="overflow-hidden rounded-xl bg-[#EFEAE2] ring-1 ring-[#1B1613]/8">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={photo}
                        alt={prod.title}
                        className="aspect-[4/3.6] sm:aspect-square w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                        loading="lazy"
                      />
                    </div>

                    <div className="mt-4 flex items-baseline justify-between gap-4">
                      <h3 className="font-display text-lg font-medium leading-snug text-[#1B1613]">
                        {prod.title}
                      </h3>
                      <span className="shrink-0 font-mono text-sm font-medium text-[#9A4A24] tabular-nums">
                        {formatCOP(Math.round(prod.priceCents / 100))}
                      </span>
                    </div>

                    <p className="mt-2 text-sm leading-relaxed text-[#5C5048] line-clamp-2">
                      {prod.description ||
                        'Elaborado a mano con mantequilla pura y cacao colombiano.'}
                    </p>
                  </div>

                  <div className="mt-4 border-t border-[#1B1613]/10 pt-2">
                    <a
                      href={prodWaUrl || '#'}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group/cta inline-flex min-h-12 w-full items-center justify-between text-sm font-medium text-[#1B1613] transition-colors hover:text-[#9A4A24] active:opacity-75"
                    >
                      <span>Pedir por WhatsApp</span>
                      <ArrowRight className="size-4 transition-transform duration-200 group-hover/cta:translate-x-1" />
                    </a>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* 4. EDITORIAL SPLIT — GIFT BOXES & CALI DELIVERY */}
      <section
        id="regalos"
        className="bg-[#1B1613] py-14 sm:py-24 lg:py-28 text-[#F8F5F0]"
      >
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-6">
              <p className="text-[13px] font-medium text-[#D99B72]">
                Detalles &amp; celebraciones en Cali
              </p>
              <h2 className="mt-3 font-display text-2xl sm:text-4xl font-medium leading-[1.12] tracking-[-0.02em] text-balance text-[#F8F5F0]">
                Cajas surtidas con dedicatoria caligrafiada y lazo de tela.
              </h2>
              <p className="mt-4 sm:mt-5 text-[15px] leading-relaxed text-[#C7BCB3]">
                Armamos cajas de regalo con nuestras galletas New York de 120g y porciones de torta Choco Milo en empaque rígido de papel vegetal, listas para sorprender el mismo día.
              </p>

              <div
                id="contacto"
                className="mt-5 flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs text-[#A99C92]"
              >
                <span>Despacho el mismo día:</span>
                <span>Ciudad Jardín</span>
                <span aria-hidden="true">·</span>
                <span>San Fernando</span>
                <span aria-hidden="true">·</span>
                <span>Granada</span>
                <span aria-hidden="true">·</span>
                <span>Santa Rita</span>
              </div>

              <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center sm:gap-5">
                <a
                  href={
                    whatsappLinkFor(meta, {
                      customMessage:
                        '¡Hola La Artista Bakery! Me gustaría encargar una caja dulce de regalo para una sorpresa en Cali.',
                    }) || '#'
                  }
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-full bg-[#F8F5F0] px-7 text-sm font-medium text-[#1B1613] transition-colors hover:bg-[#D99B72] sm:w-auto"
                >
                  <span>Cotizar caja de regalo</span>
                  <ArrowUpRight className="size-4" />
                </a>
                <a
                  href={
                    whatsappLinkFor(meta, {
                      customMessage:
                        '¡Hola La Artista Bakery! Quisiera consultar horarios y tiempos de entrega hoy en Cali.',
                    }) || '#catalogo'
                  }
                  target="_blank"
                  rel="noopener noreferrer"
                  className="link-underline inline-flex min-h-11 w-fit items-center text-sm font-medium text-[#E5DBD2] hover:text-white"
                >
                  Horarios y tiempos de entrega
                </a>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="overflow-hidden rounded-2xl ring-1 ring-white/10">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/media/editorial/gourmet-bakery.webp"
                  alt="Preparación artesanal de masa en el obrador de La Artista Bakery"
                  className="aspect-[4/3] w-full object-cover"
                  loading="lazy"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. EDITORIAL FOOTER */}
      <footer className="border-t border-white/10 bg-[#14100E] pt-12 pb-[max(2.5rem,env(safe-area-inset-bottom))] sm:py-14 text-[#C7BCB3]">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-8 sm:gap-10 pb-8 sm:pb-10 border-b border-white/10 md:grid-cols-12">
            <div className="md:col-span-5">
              <a
                href="#inicio"
                className="inline-flex min-h-11 items-center font-display text-2xl leading-none tracking-[-0.02em] text-[#F8F5F0]"
              >
                <span className="font-semibold">La Artista</span>{' '}
                <span className="font-normal italic text-[#D99B72] ml-1.5">Bakery</span>
              </a>
              <p className="mt-2 max-w-sm text-sm leading-relaxed text-[#A99C92]">
                {meta.description}. Horneado en lotes pequeños en {meta.ciudad || 'Ciudad Jardín, Cali'}.
              </p>
              <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-1 text-sm">
                {ctaWaUrl && (
                  <a
                    href={ctaWaUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="link-underline inline-flex min-h-11 items-center text-[#F8F5F0] hover:text-[#D99B72]"
                  >
                    WhatsApp directo
                  </a>
                )}
                {meta.email && (
                  <a
                    href={`mailto:${meta.email}`}
                    className="link-underline inline-flex min-h-11 items-center text-[#A99C92] hover:text-[#F8F5F0]"
                  >
                    {meta.email}
                  </a>
                )}
              </div>
            </div>

            <div className="md:col-span-3">
              <p className="text-xs font-medium text-[#8C7F75]">Recorrido</p>
              <ul className="mt-2 grid grid-cols-2 gap-x-4 sm:block text-sm">
                {HERO_NAVIGATION.map((item) => (
                  <li key={item.title}>
                    <a
                      href={item.href}
                      className="link-underline inline-flex min-h-11 items-center text-[#C7BCB3] hover:text-[#F8F5F0]"
                    >
                      {item.title}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div className="md:col-span-4 space-y-2.5 text-sm text-[#A99C92]">
              <p className="text-xs font-medium text-[#8C7F75]">
                Domicilios &amp; pagos en Cali
              </p>
              <p className="leading-relaxed">
                Entregas el mismo día en Santiago de Cali. Recibimos Nequi, Daviplata, Bancolombia y efectivo contra entrega.
              </p>
            </div>
          </div>

          <div className="mt-6 flex flex-col items-start justify-between gap-2 text-xs text-[#8C7F75] sm:flex-row sm:items-center">
            <p>© {new Date().getFullYear()} {meta.title} · Santiago de Cali, Colombia.</p>
            <p>Obrador artesanal · Valle del Cauca</p>
          </div>
        </div>
      </footer>
    </TenantShell>
  );
}
