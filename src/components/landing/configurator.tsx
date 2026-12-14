"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import {
  ArrowRight,
  BriefcaseBusiness,
  Check,
  Gift,
  Minus,
  Plus,
  RotateCcw,
  ShoppingBag,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";
import { FORMATS, formatCOP } from "@/lib/catalog-data";
import type { ComboFormat } from "@/lib/catalog-data";
import { MAX_ITEM_QUANTITY, useQuoteStore } from "@/lib/quote-store";

// Maletines agotados al final; el resto conserva el orden de catalog-data.ts
const SORTED_FORMATS = [...FORMATS].sort(
  (a, b) => Number(!!a.soldOut) - Number(!!b.soldOut)
);

const isMobileView = () =>
  typeof window !== "undefined" && window.matchMedia("(max-width: 1023px)").matches;

export function Configurator() {
  const [selectedFormat, setSelectedFormat] = useState<ComboFormat | null>(null);
  const [quantity, setQuantity] = useState(1);
  const [justAdded, setJustAdded] = useState(false);
  const addItem = useQuoteStore((s) => s.addItem);
  const formatsRef = useRef<HTMLDivElement>(null);
  const panelRef = useRef<HTMLElement>(null);

  const unitPrice = selectedFormat?.price ?? 0;

  const handleSelectFormat = (format: ComboFormat) => {
    if (format.soldOut) return;
    setSelectedFormat(format);
    setJustAdded(false);
    if (isMobileView()) {
      setTimeout(() => {
        panelRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
      }, 150);
    }
  };

  const handleAdd = () => {
    if (!selectedFormat) return;
    addItem(
      {
        id: `maletin-${selectedFormat.id}`,
        type: "format",
        name: `Maletín ${selectedFormat.name}`,
        detail: `Solo maletín, sin contenido · ${selectedFormat.dimensions}`,
        price: unitPrice,
      },
      quantity
    );
    setJustAdded(true);
    toast.success("¡Maletín agregado a tu cotización!", {
      description:
        `Maletín ${selectedFormat.name} · ${quantity} u. · ${formatCOP(unitPrice * quantity)}`,
      action: { label: "Cotizar", onClick: () => (window.location.hash = "#cotizar") },
    });
  };

  // Elegir otro maletín: reinicia la selección y vuelve a las tarjetas
  const handleAddAnother = () => {
    setSelectedFormat(null);
    setQuantity(1);
    setJustAdded(false);
    formatsRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <section id="configurador" className="relative -scroll-mt-16 sm:-scroll-mt-20 bg-forest py-20 sm:py-24">
      {/* Textura sutil */}
      <div className="pointer-events-none absolute inset-0 opacity-40" aria-hidden>
        <div className="absolute inset-0 bg-gradient-to-b from-forest-deep via-transparent to-forest-deep" />
      </div>

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6 }}
          className="mx-auto max-w-2xl text-center"
        >
          <span className="flex items-center justify-center gap-2 text-xs font-bold uppercase tracking-[0.25em] text-gold">
            <BriefcaseBusiness className="h-4 w-4" aria-hidden />
            Maletines
          </span>
          <h2 className="mt-3 font-display text-3xl font-bold text-cream sm:text-4xl">
            Elige tu maletín
          </h2>
          <p className="mt-4 text-base text-cream/70">
            Maletines funcionales y reutilizables, sin contenido. Selecciona el que más te guste y
            la cantidad que necesitas.
          </p>
        </motion.div>

        <div className="mt-12 grid gap-8 lg:grid-cols-[1fr_360px] lg:gap-10 xl:gap-12">
          {/* ---------- Columna izquierda: maletines ---------- */}
          <div
            ref={formatsRef}
            className="grid scroll-mt-24 grid-cols-2 gap-4 self-start xl:grid-cols-4"
            role="group"
            aria-label="Selecciona el maletín"
          >
            {SORTED_FORMATS.map((format) => (
              <FormatCard
                key={format.id}
                format={format}
                selected={selectedFormat?.id === format.id}
                onSelect={() => handleSelectFormat(format)}
              />
            ))}
          </div>

          {/* ---------- Columna derecha: resumen sticky ---------- */}
          <aside ref={panelRef} className="scroll-mt-4 lg:sticky lg:top-24 lg:self-start">
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.5 }}
              className="overflow-hidden rounded-2xl border border-gold/30 bg-cream shadow-2xl shadow-forest-deep/40"
              aria-label="Resumen de tu maletín"
              aria-live="polite"
            >
              <div className="border-b border-forest/10 bg-forest p-5">
                <h3 className="flex items-center gap-2.5 font-display text-xl font-bold text-cream">
                  <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-gold text-forest-deep">
                    <ShoppingBag className="h-4.5 w-4.5" aria-hidden />
                  </span>
                  Tu maletín
                </h3>
              </div>

              <div className="p-5 sm:p-6">
                {/* Maletín */}
                <div className="flex items-start justify-between gap-3">
                  {selectedFormat ? (
                    <>
                      <div className="min-w-0">
                        <p className="text-[10px] font-bold uppercase tracking-wider text-gold-deep">
                          Maletín
                        </p>
                        <p className="truncate text-sm font-bold text-forest">
                          {selectedFormat.name}
                        </p>
                        <p className="text-xs text-muted-foreground">
                          {selectedFormat.dimensions}
                        </p>
                      </div>
                      <p className="shrink-0 text-sm font-bold text-forest">
                        {formatCOP(selectedFormat.price)}
                      </p>
                    </>
                  ) : (
                    <p className="flex-1 rounded-lg border border-dashed border-forest/25 px-3 py-2.5 text-center text-xs font-semibold text-forest/50">
                      Selecciona un maletín
                    </p>
                  )}
                </div>

                {/* Unidades */}
                <div className="mt-5 flex items-center justify-between gap-3 rounded-xl border border-forest/15 bg-white p-3">
                  <div>
                    <p className="text-xs font-bold uppercase tracking-wider text-forest/70">
                      Unidades
                    </p>
                    <p className="text-[10px] text-muted-foreground">
                      ¿Cuántos maletines necesitas?
                    </p>
                  </div>
                  <div
                    className="flex h-10 items-center rounded-full border border-forest/20 bg-cream/60"
                    role="group"
                    aria-label="Cantidad de maletines"
                  >
                    <button
                      type="button"
                      onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                      disabled={quantity <= 1}
                      className="flex h-8 w-8 items-center justify-center rounded-full text-forest transition-colors hover:bg-cream disabled:cursor-not-allowed disabled:opacity-40"
                      aria-label="Reducir unidades"
                    >
                      <Minus className="h-4 w-4" aria-hidden />
                    </button>
                    <span className="w-10 text-center text-sm font-bold text-forest" aria-live="polite">
                      {quantity}
                    </span>
                    <button
                      type="button"
                      onClick={() =>
                        setQuantity((q) => Math.min(MAX_ITEM_QUANTITY, q + 1))
                      }
                      disabled={quantity >= MAX_ITEM_QUANTITY}
                      className="flex h-8 w-8 items-center justify-center rounded-full text-forest transition-colors hover:bg-cream disabled:cursor-not-allowed disabled:opacity-40"
                      aria-label="Aumentar unidades"
                    >
                      <Plus className="h-4 w-4" aria-hidden />
                    </button>
                  </div>
                </div>

                {/* Total */}
                <div className="mt-5 border-t border-forest/10 pt-4">
                  <div className="flex items-baseline justify-between gap-2">
                    <span className="text-sm font-bold uppercase tracking-wider text-forest">
                      Total estimado
                    </span>
                    <span className="font-display text-3xl font-bold text-forest">
                      {selectedFormat ? formatCOP(unitPrice * quantity) : "—"}
                    </span>
                  </div>
                  <p className="mt-1 text-right text-[11px] text-muted-foreground">
                    {selectedFormat
                      ? `${quantity} u. × ${formatCOP(unitPrice)} · IVA no incluido`
                      : "Elige un maletín para ver el total"}
                  </p>
                </div>

                {justAdded ? (
                  <div className="mt-5 space-y-2.5" aria-live="polite">
                    <p className="flex items-center justify-center gap-2 rounded-xl bg-forest px-4 py-3 text-sm font-bold text-gold">
                      <Check className="h-4 w-4" aria-hidden />
                      ¡Maletín agregado a tu cotización!
                    </p>
                    <Button
                      onClick={handleAddAnother}
                      className="w-full border border-gold/70 bg-gold py-5 text-base font-bold text-forest-deep shadow-lg transition-all hover:bg-gold-light"
                    >
                      <RotateCcw className="mr-2 h-5 w-5" aria-hidden />
                      Elegir otro maletín
                    </Button>
                    <a
                      href="#cotizar"
                      className="group flex w-full items-center justify-center gap-2 rounded-xl border-2 border-forest/15 bg-white py-4 text-sm font-bold text-forest transition-all hover:border-gold/60 hover:text-gold-deep"
                    >
                      Ir a mi cotización
                      <ArrowRight
                        className="h-4 w-4 transition-transform group-hover:translate-x-1"
                        aria-hidden
                      />
                    </a>
                  </div>
                ) : (
                  <Button
                    onClick={handleAdd}
                    disabled={!selectedFormat}
                    className="mt-5 w-full border border-gold/70 bg-gold py-5 text-base font-bold text-forest-deep shadow-lg transition-all hover:bg-gold-light disabled:cursor-not-allowed disabled:opacity-40"
                  >
                    <ShoppingBag className="mr-2 h-5 w-5" aria-hidden />
                    Agregar a mi cotización
                  </Button>
                )}

                <p className="mt-3 flex items-start justify-center gap-1.5 text-center text-[11px] leading-snug text-muted-foreground">
                  <Gift className="mt-0.5 h-3 w-3 shrink-0 text-gold-deep" aria-hidden />
                  Podrás revisar y ajustar todo en el formulario de cotización.
                </p>
              </div>
            </motion.div>
          </aside>
        </div>
      </div>
    </section>
  );
}

// ---------- Tarjeta de maletín (visual) ----------
function FormatCard({
  format,
  selected,
  onSelect,
}: {
  format: ComboFormat;
  selected: boolean;
  onSelect: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onSelect}
      disabled={format.soldOut}
      aria-pressed={selected}
      aria-label={format.soldOut ? `Maletín ${format.name} (agotado)` : undefined}
      className={`group relative overflow-hidden rounded-2xl border-2 text-left transition-all duration-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold ${
        format.soldOut
          ? "cursor-not-allowed border-cream/10 bg-forest-deep/40 opacity-60"
          : selected
            ? "cursor-pointer border-gold shadow-xl shadow-gold/20"
            : "cursor-pointer border-cream/10 bg-forest-deep/40 hover:border-gold/50"
      }`}
    >
      <div className="relative aspect-[3/4] w-full">
        <Image
          src={format.image}
          alt={`Maletín ${format.name} — ${format.dimensions}`}
          fill
          sizes="(max-width: 640px) 46vw, (max-width: 1024px) 31vw, 22vw"
          className={`object-cover transition-transform duration-500 ${
            format.soldOut ? "grayscale" : "group-hover:scale-105"
          }`}
        />
        {format.soldOut && (
          <span className="absolute left-2.5 top-2.5 rounded-full bg-holly px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-cream shadow-md">
            Agotado
          </span>
        )}
        {selected && (
          <span
            className="absolute right-2.5 top-2.5 flex h-7 w-7 items-center justify-center rounded-full bg-gold shadow-lg"
            aria-hidden
          >
            <Check className="h-4 w-4 text-forest-deep" />
          </span>
        )}
        <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-forest-deep/95 via-forest-deep/70 to-transparent p-3 pt-10">
          <p className="font-display text-base font-bold leading-tight text-cream">
            {format.name}
          </p>
          <p className="mt-0.5 text-[11px] leading-tight text-cream/70">{format.dimensions}</p>
          <p className="mt-1.5 text-sm font-bold text-gold">{formatCOP(format.price)}</p>
        </div>
      </div>
    </button>
  );
}
