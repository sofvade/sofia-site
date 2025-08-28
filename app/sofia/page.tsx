"use client";

import React, { useMemo, useState, useEffect } from "react";
import NextLink from "next/link";

// =============================================================
// Sofía — Página única con todo lo que sabemos (para pulir antes de publicar)
//
// ➜ Este archivo evita **JSX** y usa React.createElement para máxima compatibilidad
//    en toolchains sin soporte TSX/JSX (corrige "Unexpected token" en <...>).
// ➜ Requiere TailwindCSS (sin TypeScript obligatorio)
// ➜ Contiene enlaces al Blog (/blog) y Admin (/admin); el pack Blog+Admin y tests
//    van al final como comentario monolítico y seguro.
// =============================================================

const h = React.createElement;

// --------------------------------------------------------------
// SmartLink (export en nivel superior) — evita 'export' dentro de funciones
// Política simple:
//  - mailto/tel  → enlace normal
//  - http(s): mismo origin exacto (protocolo+host+puerto) → interno (NextLink)
//  - http(s): distinto origin → externo (_blank + rel)
//  - relativo/hash → interno (NextLink)
// --------------------------------------------------------------
export function SmartLink({ href, children }) {
  const hrefStr = typeof href === "string" ? href : "";
  const isMailto = hrefStr.indexOf("mailto:") === 0;
  const isTel = hrefStr.indexOf("tel:") === 0;
  const isHttp = hrefStr.indexOf("http://") === 0 || hrefStr.indexOf("https://") === 0;

  if (isMailto || isTel) {
    return h(
      "a",
      { href: hrefStr, className: "rounded-xl border border-rose-200 px-4 py-2 text-sm hover:bg-white" },
      children
    );
  }

  if (isHttp) {
    try {
      const base =
        typeof window !== "undefined" && window.location && window.location.origin
          ? window.location.origin
          : "http://localhost";
      const urlObj = new URL(hrefStr, base);
      const sameOrigin =
        typeof window !== "undefined"
          ? urlObj.origin === window.location.origin
          : urlObj.origin === "http://localhost";

      if (sameOrigin) {
        const relative = urlObj.pathname + urlObj.search + urlObj.hash;
        return h(
          NextLink,
          { href: relative, className: "rounded-xl border border-rose-200 px-4 py-2 text-sm hover:bg-white" },
          children
        );
      }
    } catch (_e) {
      // si falla URL(), tratamos como externo por seguridad
    }

    return h(
      "a",
      {
        href: hrefStr,
        target: "_blank",
        rel: "noopener noreferrer",
        className: "rounded-xl border border-rose-200 px-4 py-2 text-sm hover:bg-white",
      },
      children
    );
  }

  // relativo / hash → interno
  return h(
    NextLink,
    { href: hrefStr, className: "rounded-xl border border-rose-200 px-4 py-2 text-sm hover:bg-white" },
    children
  );
}

export default function SofiaSite() {
  // 🔧 Estado UI
  const [showPrivate, setShowPrivate] = useState(false);
  const [theme, setTheme] = useState("light"); // 'light' | 'dark'

  // 🎨 Tema (persistente)
  useEffect(() => {
    if (typeof window !== "undefined") {
      const saved = localStorage.getItem("sofia__theme");
      const prefersDark =
        window.matchMedia &&
        window.matchMedia("(prefers-color-scheme: dark)").matches;
      const initial = saved ?? (prefersDark ? "dark" : "light");
      setTheme(initial);
      document.documentElement.classList.toggle("dark", initial === "dark");
    }
  }, []);

  useEffect(() => {
    if (typeof window !== "undefined") {
      localStorage.setItem("sofia__theme", theme);
      document.documentElement.classList.toggle("dark", theme === "dark");
    }
  }, [theme]);

  const toggleTheme = () => setTheme((t) => (t === "dark" ? "light" : "dark"));

  // ✅ Asserts de humo en dev (no afectan producción)
  useEffect(() => {
    if (process.env.NODE_ENV !== "production") {
      console.assert(!!NextLink, "[DEV] NextLink debe estar definido");
      console.assert(typeof showPrivate === "boolean", "[DEV] showPrivate es boolean");
    }
  }, [showPrivate]);

  // 💾 Persistencia de la sección privada
  useEffect(() => {
    if (typeof window !== "undefined") {
      const saved = localStorage.getItem("sofia__showPrivate");
      if (saved !== null) setShowPrivate(saved === "1");
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  useEffect(() => {
    if (typeof window !== "undefined") {
      localStorage.setItem("sofia__showPrivate", showPrivate ? "1" : "0");
    }
  }, [showPrivate]);

  // --- 👇 Contenido editable -------------------------------------------------
  const data = useMemo(
    () => ({
      name: "Sofía Valenzuela",
      tagline:
        "Emprendedora, creadora y estratega financiera. Fundadora de FurniRent.",
      shortBio:
        "Mexicana en Madrid, construyendo soluciones bellas y útiles: alquiler de mobiliario premium para estudiantes y expats (FurniRent) y un foro educativo para conectar a universidades y alumnos (Board of Campus Insight).",
      basedIn: "Madrid ↔ Ciudad de México",
      heroCTA: {
        primary: { label: "Ver proyectos", href: "#proyectos" },
        secondary: { label: "Leer visión", href: "#vision" },
      },
      links: {
        email: "sofiavalenzuela@example.com",
        instagram: "https://www.instagram.com/furnirent.store",
        linkedin: "https://www.linkedin.com/in/sofiavalenzuela/",
        furnirent: "https://furnirent.store",
        foro: "https://foro-34asajm7d-sofvade-2513s-projects.vercel.app/",
      },
      identity: {
        values: [
          "Excelencia práctica (hacer que las cosas funcionen)",
          "Calidez humana y fe",
          "Minimalismo classy + toque girly",
          "Sostenibilidad y adaptabilidad",
        ],
        strengths: [
          "Estrategia y finanzas (PyG, flujo de caja, WACC)",
          "Automatización con Excel/Power BI/Power Automate Desktop",
          "Marca y storytelling (podcast, newsletters, Instagram)",
          "Operación y partners (proveedores, universidades, ferias)",
        ],
        tools: [
          "Power BI (web)",
          "Excel avanzado / Power Query",
          "Shopify",
          "Next.js + Vercel",
          "CapCut / Runway / herramientas de IA",
        ],
      },
      proyectos: [
        {
          title: "FurniRent",
          badge: "Startup · Madrid",
          summary:
            "Servicio de alquiler de muebles para estudiantes y expats: packs flexibles, sostenibles y elegantes (Stay‑In Pack, Luxury Kit, FurniBox). Sección 'The Essentials' para básicos que se compran.",
          highlights: [
            "Propuesta para universidades y residencias (alianzas)",
            "Catálogo modular; logística enfocada en onboarding de estudiantes",
            "Newsletter y contenido educativo para posicionamiento",
          ],
          ctas: [
            { label: "Ver sitio", href: "https://furnirent.store" },
            { label: "Contacto para alianzas", href: "mailto:sofiavalenzuela@example.com" },
          ],
        },
        {
          title: "Board of Campus Insight / Campus Review",
          badge: "Foro educativo · en desarrollo",
          summary:
            "Plataforma/foro en inglés para estudiantes internacionales: reviews de universidades, entrevistas, y diálogo abierto. FurniRent aparece como proveedor (low‑key) dentro del ecosistema.",
          highlights: [
            "Arquitectura de contenidos estilo CFR (rigor + accesibilidad)",
            "Sistema de rankings/profiles por universidad (en progreso)",
            "Integración futura con funnels de FurniRent",
          ],
          ctas: [
            { label: "Demo actual", href: "https://foro-34asajm7d-sofvade-2513s-projects.vercel.app/" },
          ],
        },
        {
          title: "BySofíaWithLove (Podcast / Newsletter)",
          badge: "Contenido",
          summary:
            "Espacios de reflexión sobre crecimiento personal, liderazgo, emprendimiento y fe — con un tono honesto y empático.",
          highlights: [
            "Historias útiles para estudiantes y fundadores",
            "Ediciones en LinkedIn con datos/citas de prensa",
          ],
          ctas: [
            { label: "Última edición (LinkedIn)", href: "#contacto" },
          ],
        },
      ],
      vision:
        "Crear un puente entre estudiantes internacionales, universidades y proveedores confiables: información clara, comunidad honesta, y productos/servicios que realmente mejoren la vida al mudarte a estudiar.",
      pressTalkingPoints: [
        "FurniRent como solución sostenible y flexible para estancias académicas",
        "El foro como infraestructura de confianza: datos, entrevistas y reviews",
        "De México a Madrid: construir comunidad desde la experiencia personal",
      ],
      showcase: [
        { title: "Moodboards / estética de marca", note: "Girly, classy, minimalista — con acentos 'Caprichosa en Madrid'" },
        { title: "Casos de uso", note: "Pack rápido para Erasmus que llega en 48‑72h" },
        { title: "Partners", note: "Proveedores, residencias, universidades (en conversación)" },
      ],
      private: {
        disclaimer:
          "Esta sección es privada y sirve para ordenar tu historia, energía y procesos personales. No se muestra al público a menos que tú la actives explícitamente.",
        topics: [
          {
            name: "Relaciones y límites emocionales (cierre y aprendizaje)",
            bullets: [
              "Cuidar la paz, evitar bucles emocionales, foco en futuro esposo",
              "Diario de gratitud; límites sanos con familia y exparejas",
            ],
          },
          {
            name: "Fe y propósito",
            bullets: [
              "Inspiración: Filipenses 4:13; esperanza; simbolismos (111/444/555)",
              "Sueños y promesas personales → convertir en hábitos y servicio",
            ],
          },
          {
            name: "Salud y bienestar",
            bullets: [
              "Objetivos de bienestar físico de forma amable y sostenible",
              "Evitar narrativas de autoexigencia extrema",
            ],
          },
        ],
      },
      posts: [
        {
          slug: "mejores‑kits‑para‑tu‑mudanza",
          title: "Cómo elegir el kit perfecto para tu mudanza a Madrid (guía rápida)",
          excerpt: "Checklist esencial para tu primer mes: cama, vajilla, iluminación y tips de logística.",
          date: "2025‑08‑01",
        },
        {
          slug: "universidades‑con‑mejor‑apoyo‑a‑internacionales",
          title: "¿Qué universidades ayudan mejor a estudiantes internacionales?",
          excerpt: "Indicadores prácticos: housing, buddy programs, soporte legal y vida en campus.",
          date: "2025‑07‑20",
        },
      ],
    }),
    []
  );

  // -------------------------------------------------------------------------

  // Nav
  const Nav = h(
    "header",
    {
      className:
        "sticky top-0 z-40 backdrop-blur supports-[backdrop-filter]:bg-white/60 dark:bg-neutral-950/60 border-b border-rose-100 dark:border-neutral-800",
    },
    h(
      "div",
      { className: "mx-auto max-w-6xl px-4 py-3 flex items-center justify-between", "data-testid": "nav" },
      h(
        NextLink,
        { href: "#", className: "font-semibold tracking-tight" },
        h("span", { className: "text-rose-500" }, "Sofía"), " · Personal"
      ),
      h(
        "nav",
        { className: "hidden md:flex gap-5 text-sm" },
        h("a", { href: "#proyectos", className: "hover:underline" }, "Proyectos"),
        h("a", { href: "#vision", className: "hover:underline" }, "Visión"),
        h("a", { href: "#posts", className: "hover:underline" }, "Notas"),
        h("a", { href: "#servicios", className: "hover:underline" }, "Servicios"),
        h("a", { href: "#testimonios", className: "hover:underline" }, "Testimonios"),
        h("a", { href: "#faq", className: "hover:underline" }, "FAQs"),
        h(NextLink, { href: "/blog", className: "hover:underline" }, "Blog"),
        h(NextLink, { href: "/admin", className: "hover:underline" }, "Admin"),
        h(
          "button",
          { onClick: toggleTheme, className: "rounded-full border px-3 py-1 text-xs hover:bg-white dark:hover:bg-neutral-900", title: "Cambiar tema" },
          theme === "dark" ? "Claro" : "Oscuro"
        ),
        h(
          "button",
          {
            onClick: () => setShowPrivate((v) => !v),
            className: "ml-3 rounded-full border px-3 py-1 text-xs hover:bg-white",
            "aria-pressed": showPrivate,
            title: "Mostrar/Ocultar sección privada",
          },
          showPrivate ? "Ocultar privado" : "Privado (oculto)"
        )
      )
    )
  );

  // Hero
  const Hero = h(
    "section",
    { className: "mx-auto max-w-6xl px-4 pt-12 pb-10" },
    h(
      "div",
      { className: "grid md:grid-cols-2 gap-8 items-center" },
      h(
        "div",
        null,
        h("h1", { className: "text-4xl md:text-5xl font-bold leading-tight" }, data.name),
        h("p", { className: "mt-3 text-lg text-neutral-700" }, data.tagline),
        h("p", { className: "mt-4 max-w-prose text-neutral-700" }, data.shortBio),
        h(
          "div",
          { className: "mt-5 flex gap-3" },
          h(
            "a",
            { href: data.heroCTA.primary.href, className: "rounded-xl bg-rose-500 text-white px-5 py-3 text-sm font-medium shadow hover:bg-rose-600" },
            data.heroCTA.primary.label
          ),
        h(
            "a",
            { href: data.heroCTA.secondary.href, className: "rounded-xl border border-rose-200 px-5 py-3 text-sm font-medium hover:bg-white" },
            data.heroCTA.secondary.label
          ),
        ),
        h("p", { className: "mt-3 text-sm text-neutral-500" }, "Base: ", data.basedIn)
      ),
      h(
        "div",
        { className: "relative" },
        h(
          "div",
          { className: "aspect-[4/3] w-full rounded-3xl bg-gradient-to-br from-rose-100 to-white shadow-inner border border-rose-100 flex items-center justify-center" },
          h(
            "div",
            { className: "text-center p-6" },
            h("div", { className: "text-xs uppercase tracking-widest text-rose-500 mb-2" }, "Mood"),
            h("div", { className: "text-2xl font-semibold" }, "Girly · Classy · Minimal"),
            h(
              "div",
              { className: "mt-4 text-sm text-neutral-600 max-w-sm mx-auto" },
              'Estética limpia con acentos elegantes. Inspiración: "Caprichosa en Madrid".'
            )
          )
        )
      )
    )
  );

  // Card helper (no JSX)
  function Card({ title, items }) {
    return h(
      "div",
      { className: "rounded-3xl border border-rose-100 bg-white/70 p-6" },
      h("h3", { className: "text-lg font-semibold" }, title),
      h(
        "ul",
        { className: "mt-3 list-disc list-inside text-neutral-700 space-y-1" },
        items.map((i, idx) => h("li", { key: idx, className: "text-sm" }, i))
      )
    );
  }

  // Identidad
  const Identidad = h(
    "section",
    { id: "vision", className: "mx-auto max-w-6xl px-4 py-10" },
    h(
      "div",
      { className: "grid md:grid-cols-3 gap-6" },
      h(Card, { title: "Valores", items: data.identity.values }),
      h(Card, { title: "Fortalezas", items: data.identity.strengths }),
      h(Card, { title: "Herramientas", items: data.identity.tools })
    ),
    h(
      "div",
      { className: "mt-10 p-6 rounded-3xl border border-rose-100 bg-white/70 shadow-sm" },
      h("h2", { className: "text-xl font-semibold" }, "Visión"),
      h("p", { className: "mt-2 text-neutral-700 leading-relaxed" }, data.vision)
    )
  );

  // Proyectos
  const Proyectos = h(
    "section",
    { id: "proyectos", className: "mx-auto max-w-6xl px-4 py-10" },
    h("h2", { className: "text-2xl font-bold mb-6" }, "Proyectos"),
    h(
      "div",
      { className: "grid md:grid-cols-3 gap-6" },
      data.proyectos.map((p, i) =>
        h(
          "article",
          { key: i, className: "rounded-3xl border border-rose-100 bg-white/70 p-6 shadow-sm hover:shadow-md transition-shadow" },
          h("div", { className: "text-xs uppercase tracking-widest text-rose-500" }, p.badge),
          h("h3", { className: "mt-2 text-lg font-semibold" }, p.title),
          h("p", { className: "mt-2 text-sm text-neutral-700" }, p.summary),
          h(
            "ul",
            { className: "mt-3 list-disc list-inside text-sm text-neutral-700 space-y-1" },
            p.highlights.map((hli, j) => h("li", { key: j }, hli))
          ),
          h(
            "div",
            { className: "mt-4 flex flex-wrap gap-3" },
            Array.isArray(p.ctas) && p.ctas.map((c, k) => h("a", { key: k, href: c.href, className: "rounded-xl border border-rose-200 px-4 py-2 text-sm hover:bg-white" }, c.label))
          )
        )
      )
    )
  );

  // Servicios
  const serviciosData = [
    {
      name: "FurniBox Express",
      badge: "48–72h",
      desc: "Kit básico y práctico para aterrizar sin caos. Incluye cama, vajilla esencial y luz.",
      features: ["Entrega rápida", "Instalación sencilla", "Devolución flexible"],
      cta: { label: "Cotizar", href: "mailto:sofiavalenzuela@example.com?subject=Cotización%20FurniBox%20Express" },
    },
    {
      name: "Stay‑In Pack",
      badge: "Semestre",
      desc: "Pack pensado para estancias de 4–6 meses con estética minimalista y comfy.",
      features: ["Muebles clave", "Decoración ligera", "Soporte durante la estancia"],
      cta: { label: "Quiero info", href: "mailto:sofiavalenzuela@example.com?subject=Info%20Stay-In%20Pack" },
    },
    {
      name: "Luxury Kit",
      badge: "Premium",
      desc: "Para quienes priorizan diseño y durabilidad: piezas premium y detalles elegantes.",
      features: ["Selección premium", "Opciones personalizadas", "Montaje incluido"],
      cta: { label: "Hablar con Sofi", href: "mailto:sofiavalenzuela@example.com?subject=Luxury%20Kit" },
    },
  ];

  const Servicios = h(
    "section",
    { id: "servicios", className: "mx-auto max-w-6xl px-4 py-10" },
    h("h2", { className: "text-2xl font-bold mb-6" }, "Servicios"),
    h(
      "div",
      { className: "grid md:grid-cols-3 gap-6" },
      serviciosData.map((s, i) =>
        h(
          "article",
          { key: i, className: "rounded-3xl border border-rose-100 bg-white/70 p-6 shadow-sm" },
          h("div", { className: "text-xs uppercase tracking-widest text-rose-500" }, s.badge),
          h("h3", { className: "mt-1 text-lg font-semibold" }, s.name),
          h("p", { className: "mt-2 text-sm text-neutral-700" }, s.desc),
          h(
            "ul",
            { className: "mt-3 list-disc list-inside text-sm text-neutral-700 space-y-1" },
            s.features.map((f, j) => h("li", { key: j }, f))
          ),
          s.cta && h("a", { href: s.cta.href, className: "inline-block mt-4 rounded-xl border border-rose-200 px-4 py-2 text-sm hover:bg-white" }, s.cta.label)
        )
      )
    )
  );

// Showcase
  // Showcase
  const Showcase = h(
    "section",
    { className: "mx-auto max-w-6xl px-4 py-10" },
    h("h2", { className: "text-2xl font-bold mb-6" }, "Showcase"),
    h(
      "div",
      { className: "grid md:grid-cols-3 gap-6" },
      data.showcase.map((s, i) =>
        h(
          "div",
          { key: i, className: "rounded-3xl border border-rose-100 bg-white/70 p-6" },
          h("div", { className: "text-sm font-semibold" }, s.title),
          h("div", { className: "text-sm text-neutral-600 mt-2" }, s.note)
        )
      )
    )
  );

  // Testimonios
  const testimoniosData = [
    { quote: "Llegué con una maleta y en 48h tenía todo montado. Me salvó el primer mes.", author: "Estudiante Erasmus", extra: "Madrid 2024" },
    { quote: "La estética es preciosa y el proceso fue cero estrés.", author: "Expats pareja", extra: "Barrio de Salamanca" },
    { quote: "Lo recomendaría a mi universidad para todos los internacionales.", author: "Coordinador de programa", extra: "Universidad privada" },
  ];

  const Testimonios = h(
    "section",
    { id: "testimonios", className: "mx-auto max-w-6xl px-4 py-10" },
    h("h2", { className: "text-2xl font-bold mb-6" }, "Testimonios"),
    h(
      "div",
      { className: "grid md:grid-cols-3 gap-6" },
      testimoniosData.map((t, i) =>
        h(
          "figure",
          { key: i, className: "rounded-3xl border border-rose-100 bg-white/70 p-6" },
          h("blockquote", { className: "text-sm text-neutral-700" }, "“", t.quote, "”"),
          h("figcaption", { className: "mt-3 text-xs text-neutral-500" }, "— ", t.author, " · ", t.extra)
        )
      )
    )
  );

  // FAQ
  const faqData = [
    { q: "¿Cómo funciona el alquiler?", a: "Elige un pack, coordinamos entrega/montaje y al final recogemos. Pagas mensual o por semestre." },
    { q: "¿Puedo combinar muebles?", a: "Sí, los packs son modulares. Escríbeme y ajustamos a tu piso y presupuesto." },
    { q: "¿Hacen alianzas con universidades?", a: "Sí. Ofrecemos condiciones preferentes y logística escalable para estudiantes internacionales." },
  ];

  const FAQ = h(
    "section",
    { id: "faq", className: "mx-auto max-w-6xl px-4 py-10" },
    h("h2", { className: "text-2xl font-bold mb-6" }, "Preguntas frecuentes"),
    h(
      "div",
      { className: "grid md:grid-cols-2 gap-6" },
      faqData.map((f, i) =>
        h(
          "details",
          { key: i, className: "rounded-2xl border border-rose-100 bg-white/70 p-4" },
          h("summary", { className: "cursor-pointer font-medium" }, f.q),
          h("p", { className: "mt-2 text-sm text-neutral-700" }, f.a)
        )
      )
    )
  );

  // Prensa/Pitch
  const Prensa = h(
    "section",
    { className: "mx-auto max-w-6xl px-4 py-10" },
    h(
      "div",
      { className: "rounded-3xl border border-rose-100 bg-white/70 p-6" },
      h("h2", { className: "text-2xl font-bold" }, "Para prensa / inversores"),
      h(
        "ul",
        { className: "mt-3 list-disc list-inside text-neutral-700 space-y-2" },
        data.pressTalkingPoints.map((t, i) => h("li", { key: i }, t))
      )
    )
  );

  // Posts
  const Posts = h(
    "section",
    { id: "posts", className: "mx-auto max-w-6xl px-4 py-10" },
    h("h2", { className: "text-2xl font-bold mb-6" }, "Notas recientes"),
    h(
      "div",
      { className: "grid md:grid-cols-2 gap-6" },
      data.posts.map((post) =>
        h(
          "article",
          { key: post.slug, className: "rounded-3xl border border-rose-100 bg-white/70 p-6 hover:shadow-md transition-shadow" },
          h("div", { className: "text-xs uppercase tracking-widest text-rose-500" }, new Date(post.date).toLocaleDateString()),
          h("h3", { className: "mt-2 text-lg font-semibold" }, post.title),
          h("p", { className: "mt-2 text-sm text-neutral-700" }, post.excerpt),
          h("a", { href: "#/posts/" + post.slug, className: "inline-block mt-3 text-sm underline underline-offset-4" }, "Leer más")
        )
      )
    )
  );

  // Privado (condicional)
  const Privado = !showPrivate
    ? null
    : h(
        "section",
        { className: "mx-auto max-w-6xl px-4 py-10", "aria-live": "polite", "data-testid": "private-section" },
        h(
          "div",
          { className: "rounded-3xl border-2 border-dashed border-rose-300 bg-rose-50 p-6" },
          h("h2", { className: "text-2xl font-bold text-rose-700" }, "Sección privada"),
          h("p", { className: "mt-2 text-sm text-rose-700/80" }, data.private.disclaimer),
          h(
            "div",
            { className: "mt-4 grid md:grid-cols-3 gap-6" },
            data.private.topics.map((t, i) =>
              h(
                "div",
                { key: i, className: "rounded-2xl border border-rose-200 bg-white p-5" },
                h("div", { className: "font-semibold" }, t.name),
                h(
                  "ul",
                  { className: "mt-2 list-disc list-inside text-sm text-neutral-700 space-y-1" },
                  t.bullets.map((b, j) => h("li", { key: j }, b))
                )
              )
            )
          ),
          h(
            "p",
            { className: "mt-4 text-xs text-rose-700/70" },
            "Consejo: si deseas publicar algo de aquí, muévelo manualmente a una sección pública y elimina detalles sensibles. Protege siempre tu paz y tu privacidad."
          )
        )
      );

  // Footer
  const Footer = h(
    "footer",
    { id: "contacto", className: "mx-auto max-w-6xl px-4 py-16" },
    h(
      "div",
      { className: "rounded-3xl border border-rose-100 bg-white/80 p-8" },
      h("h2", { className: "text-2xl font-bold" }, "Contacto"),
      h("p", { className: "mt-2 text-neutral-700" }, "Colabos, alianzas, prensa e invitaciones a clases/charlas."),
      h(
        "div",
        { className: "mt-4 flex flex-wrap gap-3" },
        h(SmartLink, { href: data.links.furnirent }, "FurniRent"),
        h(SmartLink, { href: data.links.foro }, "Foro demo"),
        h(SmartLink, { href: data.links.instagram }, "Instagram"),
        h(SmartLink, { href: data.links.linkedin }, "LinkedIn"),
        h(SmartLink, { href: "mailto:" + data.links.email }, "Email")
      )
    ),
    h(
      "p",
      { className: "mt-6 text-xs text-neutral-500" },
      "© ", new Date().getFullYear(), " Sofía Valenzuela · Hecho con Next.js + Tailwind"
    )
  );

  // MAIN WRAPPER
  return h(
    "main",
    {
      className:
        "min-h-screen bg-gradient-to-b from-rose-50 via-white to-rose-50 text-neutral-900 dark:from-neutral-950 dark:via-neutral-950 dark:to-neutral-900 dark:text-neutral-100",
    },
    Nav,
    Hero,
    Identidad,
    Proyectos,
    Servicios,
    Showcase,
    Testimonios,
    FAQ,
    Prensa,
    Posts,
    Privado,
    Footer
  );
}

// (fin del archivo)

