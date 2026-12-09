"use client"

import {
  useCallback,
  useEffect,
  useState,
  createContext,
  useContext,
} from "react"
import type {
  ComponentProps,
  KeyboardEvent,
  ReactElement,
  ReactNode,
} from "react"
import { Button as ButtonPrimitive } from "@base-ui/react/button"
import { Collapsible as CollapsiblePrimitive } from "@base-ui/react/collapsible"
import { Menu as MenuPrimitive } from "@base-ui/react/menu"
import { NavigationMenu as NavigationMenuPrimitive } from "@base-ui/react/navigation-menu"
import { Separator as SeparatorPrimitive } from "@base-ui/react/separator"
import { cva } from "class-variance-authority"
import type { VariantProps } from "class-variance-authority"
import Autoplay from "embla-carousel-autoplay"
import useEmblaCarousel from "embla-carousel-react"
import type { UseEmblaCarouselType } from "embla-carousel-react"
import {
  ArrowRightIcon,
  ArrowUpRightIcon,
  ChevronDownIcon,
  ChevronLeftIcon,
  ChevronRightIcon,
  CircleIcon,
  MenuIcon,
} from "lucide-react"
import { cn } from "@/lib/utils"

/* -------------------------------------------------------------------------- */
/*                                    Types                                   */
/* -------------------------------------------------------------------------- */

export type NavigationItem = {
  title: string
  href: string
}

export type NavigationSection = {
  title: string
  icon?: ReactNode
} & (
  | {
      items: NavigationItem[]
      href?: never
    }
  | {
      items?: never
      href: string
    }
)

export type MenuData = {
  id: number
  title?: string
  subtitle?: string
  priceLabel?: string
  img: string
  imgAlt: string
  userAvatar?: string
  userInitials?: string
  userName?: string
  userLocation?: string
  userComment: string
}

export type HeroSection41Props = {
  /** Links rendered in the header navigation (and mobile menu). */
  navigationData?: NavigationSection[]
  /** Creations shown in the synchronized carousels with customer reviews. */
  menudata?: MenuData[]
  brandName?: string
  brandHref?: string
  /** Quiet unboxed metadata line rendered above the hero headline. */
  kicker?: string
  /** Label of the header call-to-action button. */
  headerCtaLabel?: string
  headerCtaHref?: string
  headerCtaExternal?: boolean
  heading?: ReactNode
  description?: string
  primaryCtaLabel?: string
  secondaryCtaLabel?: string
  primaryCtaHref?: string
  secondaryCtaHref?: string
  primaryCtaExternal?: boolean
  secondaryCtaExternal?: boolean
  /** Whether to render the fixed top navigation header. Defaults to true. */
  showHeader?: boolean
  /** Delay between automatic slides in milliseconds. */
  autoplayDelay?: number
  /** Callback fired whenever the active carousel slide changes. */
  onSlideChange?: (index: number, item: MenuData) => void
  className?: string
}

/* -------------------------------------------------------------------------- */
/*                         UI primitives (self-contained)                     */
/* -------------------------------------------------------------------------- */

const buttonVariants = cva(
  "group/button inline-flex shrink-0 items-center justify-center rounded-full border border-transparent bg-clip-padding text-sm font-medium whitespace-nowrap transition-all duration-200 outline-none select-none focus-visible:ring-2 focus-visible:ring-[#9A4A24]/40 focus-visible:ring-offset-2 focus-visible:ring-offset-[#F8F5F0] active:translate-y-px disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
  {
    variants: {
      variant: {
        default: "bg-[#1B1613] text-[#F8F5F0] hover:bg-[#9A4A24]",
        outline:
          "border-[#1B1613]/18 bg-transparent text-[#1B1613] hover:border-[#1B1613] hover:bg-[#1B1613]/4",
      },
      size: {
        default: "min-h-11 gap-2 px-4 sm:min-h-10 sm:px-5",
        lg: "min-h-12 gap-2 px-6 py-2.5",
        "icon-lg": "size-11 sm:size-10",
      },
    },
    defaultVariants: { variant: "default", size: "default" },
  }
)

const Button = ({
  className,
  variant = "default",
  size = "default",
  ...props
}: ButtonPrimitive.Props & VariantProps<typeof buttonVariants>) => {
  return (
    <ButtonPrimitive
      data-slot="button"
      className={cn(buttonVariants({ variant, size, className }))}
      {...props}
    />
  )
}

const Separator = ({
  className,
  orientation = "horizontal",
  ...props
}: SeparatorPrimitive.Props) => {
  return (
    <SeparatorPrimitive
      data-slot="separator"
      orientation={orientation}
      className={cn(
        "shrink-0 bg-[#1B1613]/12 data-horizontal:h-px data-horizontal:w-full data-vertical:w-px data-vertical:self-stretch",
        className
      )}
      {...props}
    />
  )
}

type CarouselApi = UseEmblaCarouselType[1]
type UseCarouselParameters = Parameters<typeof useEmblaCarousel>
type CarouselProps = {
  opts?: UseCarouselParameters[0]
  plugins?: UseCarouselParameters[1]
  setApi?: (api: CarouselApi) => void
}

const CarouselContext = createContext<{
  carouselRef: ReturnType<typeof useEmblaCarousel>[0]
} | null>(null)

const useCarousel = () => {
  const context = useContext(CarouselContext)

  if (!context) {
    throw new Error("useCarousel must be used within a <Carousel />")
  }

  return context
}

const Carousel = ({
  opts,
  setApi,
  plugins,
  className,
  children,
  ...props
}: ComponentProps<"div"> & CarouselProps) => {
  const [carouselRef, api] = useEmblaCarousel({ ...opts, axis: "x" }, plugins)

  const handleKeyDown = useCallback(
    (event: KeyboardEvent<HTMLDivElement>) => {
      if (event.key === "ArrowLeft") {
        event.preventDefault()
        api?.scrollPrev()
      } else if (event.key === "ArrowRight") {
        event.preventDefault()
        api?.scrollNext()
      }
    },
    [api]
  )

  useEffect(() => {
    if (!api || !setApi) return
    setApi(api)
  }, [api, setApi])

  return (
    <CarouselContext.Provider value={{ carouselRef }}>
      <div
        onKeyDownCapture={handleKeyDown}
        className={cn("relative", className)}
        role="region"
        aria-roledescription="carousel"
        data-slot="carousel"
        {...props}
      >
        {children}
      </div>
    </CarouselContext.Provider>
  )
}

const CarouselContent = ({ className, ...props }: ComponentProps<"div">) => {
  const { carouselRef } = useCarousel()

  return (
    <div
      ref={carouselRef}
      className="overflow-hidden"
      data-slot="carousel-content"
    >
      <div className={cn("-ml-4 flex", className)} {...props} />
    </div>
  )
}

const CarouselItem = ({ className, ...props }: ComponentProps<"div">) => {
  return (
    <div
      role="group"
      aria-roledescription="slide"
      data-slot="carousel-item"
      className={cn("min-w-0 shrink-0 grow-0 basis-full pl-4", className)}
      {...props}
    />
  )
}

const DropdownMenuContent = ({
  align = "start",
  alignOffset = 0,
  side = "bottom",
  sideOffset = 8,
  className,
  ...props
}: MenuPrimitive.Popup.Props &
  Pick<
    MenuPrimitive.Positioner.Props,
    "align" | "alignOffset" | "side" | "sideOffset"
  >) => {
  return (
    <MenuPrimitive.Portal>
      <MenuPrimitive.Positioner
        className="isolate z-50 outline-none"
        align={align}
        alignOffset={alignOffset}
        side={side}
        sideOffset={sideOffset}
      >
        <MenuPrimitive.Popup
          data-slot="dropdown-menu-content"
          className={cn(
            "z-50 max-h-(--available-height) w-(--anchor-width) min-w-52 origin-(--transform-origin) overflow-x-hidden overflow-y-auto rounded-xl bg-[#FAF7F2] p-1.5 text-[#1B1613] shadow-xl ring-1 ring-[#1B1613]/12 duration-150 outline-none data-[side=bottom]:slide-in-from-top-2 data-open:animate-in data-open:fade-in-0 data-open:zoom-in-95 data-closed:animate-out data-closed:overflow-hidden data-closed:fade-out-0 data-closed:zoom-out-95",
            className
          )}
          {...props}
        />
      </MenuPrimitive.Positioner>
    </MenuPrimitive.Portal>
  )
}

const DropdownMenuItem = ({
  className,
  ...props
}: MenuPrimitive.Item.Props) => {
  return (
    <MenuPrimitive.Item
      data-slot="dropdown-menu-item"
      className={cn(
        "group/dropdown-menu-item relative flex min-h-12 cursor-pointer items-center gap-2 rounded-lg px-3.5 py-2.5 text-[15px] font-medium text-[#1B1613]/85 outline-hidden select-none focus:bg-[#1B1613]/6 focus:text-[#1B1613] data-disabled:pointer-events-none data-disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
        className
      )}
      {...props}
    />
  )
}

const navigationMenuTriggerStyle = cva(
  "group/navigation-menu-trigger inline-flex h-10 w-max items-center justify-center px-1 py-1.5 text-[14px] font-medium whitespace-nowrap shrink-0 transition-colors outline-none text-[#1B1613]/68 hover:text-[#1B1613] focus:text-[#1B1613] focus-visible:ring-2 focus-visible:ring-[#9A4A24]/40 disabled:pointer-events-none disabled:opacity-50"
)

const NavigationMenu = ({
  align = "start",
  className,
  children,
  ...props
}: NavigationMenuPrimitive.Root.Props &
  Pick<NavigationMenuPrimitive.Positioner.Props, "align">) => {
  return (
    <NavigationMenuPrimitive.Root
      data-slot="navigation-menu"
      className={cn(
        "group/navigation-menu relative flex max-w-max flex-1 items-center justify-center",
        className
      )}
      {...props}
    >
      {children}
      <NavigationMenuPrimitive.Portal>
        <NavigationMenuPrimitive.Positioner
          side="bottom"
          sideOffset={8}
          align={align}
          alignOffset={0}
          className="isolate z-50 h-(--positioner-height) w-(--positioner-width) max-w-(--available-width) transition-[top,left,right,bottom] duration-[0.35s] ease-[cubic-bezier(0.22,1,0.36,1)] data-instant:transition-none"
        >
          <NavigationMenuPrimitive.Popup className="xs:w-(--popup-width) relative h-(--popup-height) w-(--popup-width) origin-(--transform-origin) rounded-xl bg-[#FAF7F2] text-[#1B1613] shadow-lg ring-1 ring-[#1B1613]/12 transition-[opacity,transform,width,height,scale,translate] duration-[0.35s] ease-[cubic-bezier(0.22,1,0.36,1)] outline-none data-ending-style:scale-90 data-ending-style:opacity-0 data-ending-style:duration-150 data-starting-style:scale-90 data-starting-style:opacity-0">
            <NavigationMenuPrimitive.Viewport className="relative size-full overflow-hidden" />
          </NavigationMenuPrimitive.Popup>
        </NavigationMenuPrimitive.Positioner>
      </NavigationMenuPrimitive.Portal>
    </NavigationMenuPrimitive.Root>
  )
}

const NavigationMenuList = ({
  className,
  ...props
}: ComponentProps<typeof NavigationMenuPrimitive.List>) => {
  return (
    <NavigationMenuPrimitive.List
      data-slot="navigation-menu-list"
      className={cn(
        "group flex flex-1 list-none items-center justify-center gap-7",
        className
      )}
      {...props}
    />
  )
}

const NavigationMenuItem = ({
  className,
  ...props
}: ComponentProps<typeof NavigationMenuPrimitive.Item>) => {
  return (
    <NavigationMenuPrimitive.Item
      data-slot="navigation-menu-item"
      className={cn("relative", className)}
      {...props}
    />
  )
}

const NavigationMenuTrigger = ({
  className,
  children,
  ...props
}: NavigationMenuPrimitive.Trigger.Props) => {
  return (
    <NavigationMenuPrimitive.Trigger
      data-slot="navigation-menu-trigger"
      className={cn(navigationMenuTriggerStyle(), "group", className)}
      {...props}
    >
      {children}{" "}
      <ChevronDownIcon
        className="relative top-px ml-1 size-3.5 transition duration-300 group-data-popup-open/navigation-menu-trigger:rotate-180 group-data-open/navigation-menu-trigger:rotate-180"
        aria-hidden="true"
      />
    </NavigationMenuPrimitive.Trigger>
  )
}

const NavigationMenuContent = ({
  className,
  ...props
}: NavigationMenuPrimitive.Content.Props) => {
  return (
    <NavigationMenuPrimitive.Content
      data-slot="navigation-menu-content"
      className={cn(
        "h-full w-auto p-1.5 transition-[opacity,transform,translate] duration-[0.35s] ease-[cubic-bezier(0.22,1,0.36,1)] data-ending-style:opacity-0 data-starting-style:opacity-0 data-[motion=from-end]:slide-in-from-right-52 data-[motion=from-start]:slide-in-from-left-52 data-[motion=to-end]:slide-out-to-right-52 data-[motion=to-start]:slide-out-to-left-52 data-[motion^=from-]:animate-in data-[motion^=from-]:fade-in data-[motion^=to-]:animate-out data-[motion^=to-]:fade-out",
        className
      )}
      {...props}
    />
  )
}

const NavigationMenuLink = ({
  className,
  ...props
}: NavigationMenuPrimitive.Link.Props) => {
  return (
    <NavigationMenuPrimitive.Link
      data-slot="navigation-menu-link"
      className={cn(
        "flex items-center gap-2 rounded-lg p-2 text-sm transition-colors outline-none hover:bg-[#1B1613]/5 hover:text-[#1B1613] focus:bg-[#1B1613]/5 focus-visible:ring-2 focus-visible:ring-[#9A4A24]/40 [&_svg:not([class*='size-'])]:size-4",
        className
      )}
      {...props}
    />
  )
}

/* -------------------------------------------------------------------------- */
/*                                 Wordmark                                   */
/* -------------------------------------------------------------------------- */

function EditorialWordmark({ brandName }: { brandName: string }) {
  const parts = brandName.trim().split(/\s+/)
  if (parts.length > 1) {
    const tail = parts[parts.length - 1]
    const head = parts.slice(0, -1).join(" ")
    return (
      <span className="font-display text-[1.22rem] sm:text-[1.32rem] leading-none tracking-[-0.02em] text-[#1B1613] whitespace-nowrap">
        <span className="font-semibold">{head}</span>{" "}
        <span className="font-normal italic text-[#9A4A24]">{tail}</span>
      </span>
    )
  }

  return (
    <span className="font-display text-[1.25rem] font-semibold tracking-[-0.02em] text-[#1B1613] whitespace-nowrap">
      {brandName}
    </span>
  )
}

/* -------------------------------------------------------------------------- */
/*                              Header navigation                             */
/* -------------------------------------------------------------------------- */

const MenuNavigation = ({
  navigationData,
  className,
  align = "start",
}: {
  navigationData: NavigationSection[]
  className?: string
  align?: "start" | "center" | "end"
}) => {
  return (
    <NavigationMenu className={className} align={align}>
      <NavigationMenuList>
        {navigationData.map((navItem) => {
          if (navItem.href) {
            return (
              <NavigationMenuItem key={navItem.title}>
                <NavigationMenuLink
                  href={navItem.href}
                  className={cn(
                    navigationMenuTriggerStyle(),
                    "link-underline rounded-none bg-transparent! px-0 py-1 hover:bg-transparent! focus:bg-transparent!"
                  )}
                >
                  {navItem.title}
                </NavigationMenuLink>
              </NavigationMenuItem>
            )
          }

          return (
            <NavigationMenuItem key={navItem.title}>
              <NavigationMenuTrigger className="bg-transparent px-0 py-1">
                {navItem.title}
              </NavigationMenuTrigger>
              <NavigationMenuContent className="w-auto data-[motion=from-end]:slide-in-from-right-30! data-[motion=from-start]:slide-in-from-left-30! data-[motion=to-end]:slide-out-to-right-30! data-[motion=to-start]:slide-out-to-left-30!">
                <ul className="grid w-44 gap-1">
                  <li>
                    {navItem.items?.map((item) => (
                      <NavigationMenuLink key={item.title} href={item.href}>
                        {item.title}
                      </NavigationMenuLink>
                    ))}
                  </li>
                </ul>
              </NavigationMenuContent>
            </NavigationMenuItem>
          )
        })}
      </NavigationMenuList>
    </NavigationMenu>
  )
}

const MenuDropdown = ({
  trigger,
  navigationData,
  align = "start",
}: {
  trigger: ReactElement
  navigationData: NavigationSection[]
  align?: "center" | "end" | "start"
}) => {
  return (
    <MenuPrimitive.Root>
      <MenuPrimitive.Trigger render={trigger} />
      <DropdownMenuContent className="w-56" align={align}>
        {navigationData.map((navItem) => {
          if (navItem.href) {
            return (
              <DropdownMenuItem
                key={navItem.title}
                render={<a href={navItem.href} />}
              >
                {navItem.icon}
                {navItem.title}
              </DropdownMenuItem>
            )
          }

          return (
            <CollapsiblePrimitive.Root
              key={navItem.title}
              render={<MenuPrimitive.Group />}
            >
              <CollapsiblePrimitive.Trigger
                nativeButton={false}
                render={
                  <DropdownMenuItem
                    closeOnClick={false}
                    className="group justify-between"
                  />
                }
              >
                {navItem.icon}
                <span className="flex-1">{navItem.title}</span>
                <ChevronRightIcon className="shrink-0 transition-transform group-data-panel-open:rotate-90" />
              </CollapsiblePrimitive.Trigger>
              <CollapsiblePrimitive.Panel className="pl-2">
                {navItem.items?.map((item) => (
                  <DropdownMenuItem
                    key={item.title}
                    render={<a href={item.href} />}
                  >
                    <CircleIcon className="size-2.5" />
                    <span>{item.title}</span>
                  </DropdownMenuItem>
                ))}
              </CollapsiblePrimitive.Panel>
            </CollapsiblePrimitive.Root>
          )
        })}
      </DropdownMenuContent>
    </MenuPrimitive.Root>
  )
}

const Header = ({
  navigationData,
  brandName,
  brandHref,
  ctaLabel,
  ctaHref,
  ctaExternal,
}: {
  navigationData: NavigationSection[]
  brandName: string
  brandHref: string
  ctaLabel: string
  ctaHref: string
  ctaExternal?: boolean
}) => {
  const [isScrolled, setIsScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 12)
    }

    window.addEventListener("scroll", handleScroll, { passive: true })
    handleScroll()

    return () => {
      window.removeEventListener("scroll", handleScroll)
    }
  }, [])

  const externalProps = ctaExternal
    ? { target: "_blank", rel: "noopener noreferrer" }
    : {}

  return (
    <header
      className={cn(
        "fixed top-0 z-50 h-16 sm:h-[72px] w-full border-b transition-all duration-200",
        isScrolled
          ? "border-[#1B1613]/12 bg-[#F8F5F0]/88 backdrop-blur-xl"
          : "border-[#1B1613]/8 bg-[#F8F5F0]/75 backdrop-blur-sm"
      )}
    >
      <div className="mx-auto flex h-full max-w-6xl items-center justify-between gap-3 sm:gap-8 px-4 sm:px-6 lg:px-8">
        {/* Zone 1: Pure Typographic Wordmark */}
        <a
          href={brandHref}
          className="inline-flex min-h-11 shrink-0 items-center rounded-sm outline-none focus-visible:ring-2 focus-visible:ring-[#9A4A24]/40"
        >
          <EditorialWordmark brandName={brandName} />
        </a>

        {/* Zone 2: Clean Single-Line Editorial Navigation */}
        <MenuNavigation
          navigationData={navigationData}
          className="max-lg:hidden"
        />

        {/* Zone 3: Single Primary Action + Minimal Mobile Menu */}
        <div className="flex shrink-0 items-center gap-2">
          <Button
            size="default"
            className="min-h-11 sm:min-h-10 gap-1.5 rounded-full bg-[#1B1613] px-4 sm:px-5 text-[13px] font-medium text-[#F8F5F0] hover:bg-[#9A4A24]"
            render={<a href={ctaHref} {...externalProps} />}
            nativeButton={false}
          >
            <span>{ctaLabel}</span>
            <ArrowUpRightIcon className="size-3.5 transition-transform duration-200 group-hover/button:translate-x-0.5 group-hover/button:-translate-y-0.5" />
          </Button>

          <MenuDropdown
            align="end"
            navigationData={navigationData}
            trigger={
              <Button
                variant="outline"
                size="icon-lg"
                className="rounded-full lg:hidden"
                aria-label="Abrir menú de navegación"
              >
                <MenuIcon className="size-4.5" />
                <span className="sr-only">Menú</span>
              </Button>
            }
          />
        </div>
      </div>
    </header>
  )
}

/* -------------------------------------------------------------------------- */
/*                               Image Fallbacks                              */
/* -------------------------------------------------------------------------- */

function DishShowcaseImage({
  src,
  alt,
  className,
}: {
  src: string
  alt: string
  className?: string
}) {
  const [failed, setFailed] = useState(false)

  if (failed || !src) {
    return (
      <div
        className={cn(
          "flex flex-col items-center justify-center bg-[#EFEAE2] text-[#6B5E55]",
          className
        )}
      >
        <span className="font-display text-sm italic">{alt}</span>
      </div>
    )
  }

  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={className}
    />
  )
}

/* -------------------------------------------------------------------------- */
/*                                Hero section                                */
/* -------------------------------------------------------------------------- */

const HeroSection41 = ({
  navigationData = [],
  menudata = [],
  brandName = "La Artista Bakery",
  brandHref = "#inicio",
  kicker = "Ciudad Jardín, Cali · Obrador artesanal horneado cada mañana",
  headerCtaLabel = "Pedir hoy",
  headerCtaHref,
  headerCtaExternal = false,
  heading = (
    <>
      Mantequilla pura, cacao de origen y{" "}
      <span className="font-normal italic text-[#9A4A24]">
        centros fundentes.
      </span>
    </>
  ),
  description = "Sin premezclas de caja ni conservantes. Cada mañana horneamos en lotes pequeños galletas estilo New York de 120g, torta húmeda de Choco Milo y cheesecake artesanal.",
  primaryCtaLabel = "Pedir horneado del día",
  secondaryCtaLabel = "Explorar la vitrina",
  primaryCtaHref = "#",
  secondaryCtaHref = "#catalogo",
  primaryCtaExternal = false,
  secondaryCtaExternal = false,
  showHeader = true,
  autoplayDelay = 4800,
  onSlideChange,
  className,
}: HeroSection41Props) => {
  const [mainApi, setMainApi] = useState<CarouselApi>()
  const [thumbApi, setThumbApi] = useState<CarouselApi>()
  const [commentsApi, setCommentsApi] = useState<CarouselApi>()
  const [current, setCurrent] = useState(0)
  const [autoplay] = useState(() =>
    Autoplay({
      delay: autoplayDelay,
      stopOnInteraction: false,
      stopOnMouseEnter: true,
    })
  )

  // Keep the three carousels in sync, whichever one the user interacts with.
  useEffect(() => {
    const apis = [mainApi, thumbApi, commentsApi]
    const cleanups: Array<() => void> = []

    apis.forEach((api) => {
      if (!api) return

      const onSelect = () => {
        const selectedIndex = api.selectedScrollSnap()

        setCurrent(selectedIndex)
        if (onSlideChange && menudata[selectedIndex]) {
          onSlideChange(selectedIndex, menudata[selectedIndex])
        }
        apis.forEach((other) => {
          if (other && other !== api) other.scrollTo(selectedIndex)
        })
      }

      api.on("select", onSelect)
      cleanups.push(() => api.off("select", onSelect))
    })

    return () => cleanups.forEach((cleanup) => cleanup())
  }, [mainApi, thumbApi, commentsApi, menudata, onSlideChange])

  const handleThumbClick = useCallback(
    (index: number) => {
      mainApi?.scrollTo(index)
    },
    [mainApi]
  )

  const handlePrev = useCallback(() => {
    mainApi?.scrollPrev()
  }, [mainApi])

  const handleNext = useCallback(() => {
    mainApi?.scrollNext()
  }, [mainApi])

  const primaryExternalProps = primaryCtaExternal
    ? { target: "_blank", rel: "noopener noreferrer" }
    : {}
  const secondaryExternalProps = secondaryCtaExternal
    ? { target: "_blank", rel: "noopener noreferrer" }
    : {}

  const activeItem = menudata[current] || menudata[0]
  const totalSlides = menudata.length

  return (
    <div
      id="inicio"
      className={cn(
        "overflow-x-clip border-b border-[#1B1613]/10 bg-[#F8F5F0] text-[#1B1613]",
        className
      )}
    >
      {showHeader && (
        <Header
          navigationData={navigationData}
          brandName={brandName}
          brandHref={brandHref}
          ctaLabel={headerCtaLabel}
          ctaHref={headerCtaHref || primaryCtaHref}
          ctaExternal={headerCtaExternal || primaryCtaExternal}
        />
      )}

      <div className={cn("flex flex-col", showHeader ? "pt-16 sm:pt-[72px]" : "")}>
        <section className="flex-1 py-7 sm:py-14 lg:py-20">
          <div className="mx-auto flex h-full max-w-6xl flex-col gap-9 sm:gap-12 lg:gap-16 px-4 sm:px-6 lg:px-8">
            {/* Hero Main Split: Editorial Copy + Full-Bleed Archival Showcase */}
            <div className="grid grid-cols-1 items-center gap-8 sm:gap-10 lg:grid-cols-12 lg:gap-14">
              <div className="flex w-full flex-col justify-center gap-4 sm:gap-6 lg:col-span-7">
                {kicker && (
                  <p className="text-[13px] font-medium text-[#6B5E55]">
                    {kicker}
                  </p>
                )}

                <h1 className="font-display text-[clamp(2.25rem,8vw,4.15rem)] leading-[1.06] font-medium tracking-[-0.025em] text-balance text-[#1B1613]">
                  {heading}
                </h1>

                <p className="max-w-xl text-[15px] leading-[1.65] text-[#5C5048] sm:text-[17px]">
                  {description}
                </p>

                <div className="mt-1 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center sm:gap-3.5">
                  <Button
                    size="lg"
                    className="min-h-12 w-full rounded-full bg-[#1B1613] px-7 text-sm font-medium text-[#F8F5F0] hover:bg-[#9A4A24] sm:w-auto"
                    render={<a href={primaryCtaHref} {...primaryExternalProps} />}
                    nativeButton={false}
                  >
                    <span>{primaryCtaLabel}</span>
                    <ArrowRightIcon className="transition-transform duration-200 group-hover/button:translate-x-0.5" />
                  </Button>
                  <Button
                    size="lg"
                    variant="outline"
                    className="min-h-12 w-full rounded-full border-[#1B1613]/20 px-6 text-sm font-medium text-[#1B1613] hover:border-[#1B1613] sm:w-auto"
                    render={<a href={secondaryCtaHref} {...secondaryExternalProps} />}
                    nativeButton={false}
                  >
                    {secondaryCtaLabel}
                  </Button>
                </div>
              </div>

              {/* Right Column: Editorial Framed Food Photography Carousel */}
              <div className="w-full lg:col-span-5">
                <Carousel
                  className="w-full"
                  setApi={setMainApi}
                  plugins={[autoplay]}
                  opts={{ loop: true }}
                  aria-label="Especialidades destacadas de La Artista Bakery"
                >
                  <CarouselContent>
                    {menudata.map((item) => (
                      <CarouselItem key={item.id} className="w-full">
                        <div className="overflow-hidden rounded-2xl bg-[#EFEAE2] ring-1 ring-[#1B1613]/10">
                          <DishShowcaseImage
                            src={item.img}
                            alt={item.imgAlt}
                            className="aspect-[4/3.6] sm:aspect-[4/4.1] w-full object-cover"
                          />
                        </div>
                      </CarouselItem>
                    ))}
                  </CarouselContent>
                </Carousel>

                {/* Caption & Tactile Navigation Bar */}
                {activeItem && (
                  <div className="mt-3.5 flex items-center justify-between gap-3 border-b border-[#1B1613]/10 pb-3.5">
                    <div className="min-w-0">
                      <p className="truncate font-display text-base font-medium text-[#1B1613]">
                        {activeItem.title}
                      </p>
                      <div className="mt-0.5 flex items-center gap-2 text-xs text-[#6B5E55]">
                        {activeItem.priceLabel && (
                          <span className="font-mono font-medium text-[#9A4A24] tabular-nums">
                            {activeItem.priceLabel}
                          </span>
                        )}
                        {totalSlides > 0 && (
                          <>
                            <span aria-hidden="true">·</span>
                            <span className="font-mono tabular-nums">
                              {String(current + 1).padStart(2, "0")} /{" "}
                              {String(totalSlides).padStart(2, "0")}
                            </span>
                          </>
                        )}
                      </div>
                    </div>

                    <div className="flex shrink-0 items-center gap-2">
                      <button
                        type="button"
                        onClick={handlePrev}
                        aria-label="Ver especialidad anterior"
                        className="flex size-11 sm:size-10 cursor-pointer items-center justify-center rounded-full border border-[#1B1613]/15 text-[#1B1613] transition-colors hover:border-[#1B1613] hover:bg-[#1B1613] hover:text-[#F8F5F0] active:scale-95"
                      >
                        <ChevronLeftIcon className="size-4.5 sm:size-4" />
                      </button>
                      <button
                        type="button"
                        onClick={handleNext}
                        aria-label="Ver siguiente especialidad"
                        className="flex size-11 sm:size-10 cursor-pointer items-center justify-center rounded-full border border-[#1B1613]/15 text-[#1B1613] transition-colors hover:border-[#1B1613] hover:bg-[#1B1613] hover:text-[#F8F5F0] active:scale-95"
                      >
                        <ChevronRightIcon className="size-4.5 sm:size-4" />
                      </button>
                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* Bottom Synchronized Strip: Editorial Thumbnail Index + Cali Reviews */}
            <div className="grid grid-cols-1 items-center gap-7 sm:gap-8 border-t border-[#1B1613]/10 pt-7 sm:pt-8 lg:grid-cols-12 lg:gap-12">
              <Carousel
                className="relative w-full max-lg:order-2 lg:col-span-7"
                setApi={setThumbApi}
                opts={{ loop: true, align: "start" }}
                aria-label="Selector de postres artesanales"
              >
                <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-8 bg-gradient-to-l from-[#F8F5F0] to-transparent sm:hidden" />
                <CarouselContent className="flex">
                  {menudata.map((item, index) => {
                    const isActive = current === index
                    return (
                      <CarouselItem
                        key={item.id}
                        className="basis-[68%] sm:basis-1/3 lg:basis-1/3"
                      >
                        <button
                          type="button"
                          onClick={() => handleThumbClick(index)}
                          aria-label={`Seleccionar ${item.title || item.imgAlt}`}
                          aria-pressed={isActive}
                          className={cn(
                            "group flex min-h-16 w-full cursor-pointer items-center gap-3 border-b-2 pb-3 text-left transition-all duration-200 outline-none focus-visible:ring-2 focus-visible:ring-[#9A4A24]/40",
                            isActive
                              ? "border-[#9A4A24]"
                              : "border-transparent hover:border-[#1B1613]/25"
                          )}
                        >
                          <div className="size-13 shrink-0 overflow-hidden rounded-lg bg-[#EFEAE2] ring-1 ring-[#1B1613]/8">
                            <DishShowcaseImage
                              src={item.img}
                              alt={item.imgAlt}
                              className={cn(
                                "h-full w-full object-cover transition-transform duration-300",
                                isActive
                                  ? "scale-105"
                                  : "opacity-80 group-hover:opacity-100"
                              )}
                            />
                          </div>
                          <div className="min-w-0">
                            <span
                              className={cn(
                                "block font-mono text-[11px] tabular-nums transition-colors",
                                isActive ? "text-[#9A4A24]" : "text-[#6B5E55]"
                              )}
                            >
                              {String(index + 1).padStart(2, "0")}
                            </span>
                            <span
                              className={cn(
                                "mt-0.5 block truncate text-[13px] sm:text-xs font-medium transition-colors",
                                isActive
                                  ? "text-[#1B1613]"
                                  : "text-[#6B5E55] group-hover:text-[#1B1613]"
                              )}
                            >
                              {item.title}
                            </span>
                          </div>
                        </button>
                      </CarouselItem>
                    )
                  })}
                </CarouselContent>
              </Carousel>

              <Carousel
                className="flex w-full items-center lg:col-span-5"
                setApi={setCommentsApi}
                opts={{ loop: true }}
                aria-label="Opiniones de clientes en Santiago de Cali"
              >
                <CarouselContent>
                  {menudata.map((item) => (
                    <CarouselItem
                      key={item.id}
                      className="flex w-full items-start gap-4"
                    >
                      <Separator
                        orientation="vertical"
                        className="hidden h-12 w-px bg-[#9A4A24]/45 sm:block data-vertical:self-center"
                      />
                      <div className="min-w-0">
                        <p className="font-display text-[15px] leading-relaxed italic text-[#1B1613]">
                          “{item.userComment}”
                        </p>
                        {(item.userName || item.userLocation) && (
                          <p className="mt-1.5 text-xs text-[#6B5E55]">
                            <span className="font-medium text-[#1B1613]">
                              {item.userName}
                            </span>
                            {item.userName && item.userLocation && (
                              <span aria-hidden="true"> · </span>
                            )}
                            {item.userLocation && <span>{item.userLocation}</span>}
                          </p>
                        )}
                      </div>
                    </CarouselItem>
                  ))}
                </CarouselContent>
              </Carousel>
            </div>
          </div>
        </section>
      </div>
    </div>
  )
}

export default HeroSection41
