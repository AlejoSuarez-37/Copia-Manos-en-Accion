import Image from "next/image";
import { DonateButton } from "@/components/donate-button";
import { MenuIcon } from "@/components/icons";

const navItems = [
  "Quiénes somos",
  "Ejes de acción",
  "Talleres",
  "Noticias",
  "Contacto",
];

export function SiteHeader() {
  return (
    <header className="w-full bg-background">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-6 px-6 py-5">
        <a href="#" className="flex items-center gap-2" aria-label="Manos en Acción, inicio">
          <Image
            src="/images/logo-manos.png"
            alt=""
            width={1408}
            height={768}
            priority
            className="h-11 w-auto"
          />
          <span className="flex flex-col text-[17px] font-medium uppercase leading-[1.05] tracking-wide text-brand">
            <span>Manos</span>
            <span>en Acción</span>
          </span>
        </a>

        <nav aria-label="Principal" className="hidden md:block">
          <ul className="flex items-center gap-8">
            {navItems.map((item) => (
              <li key={item}>
                <button
                  type="button"
                  className="text-sm font-medium text-foreground transition-colors hover:text-brand"
                >
                  {item}
                </button>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-3">
          <DonateButton className="hidden sm:inline-flex" />
          <button
            type="button"
            aria-label="Abrir menú"
            className="inline-flex size-11 items-center justify-center rounded-full border border-border text-foreground md:hidden"
          >
            <MenuIcon className="size-5" />
          </button>
        </div>
      </div>
    </header>
  );
}
