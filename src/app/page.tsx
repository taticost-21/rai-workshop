import Link from "next/link";
import { Luna } from "@/components/alma/Luna";
import { Estrella8, EstrellaMini } from "@/components/alma/Estrella";
import { RamitaCeleste, RamitaLuna } from "@/components/alma/Ramita";

const colores = [
  { nombre: "Salvia Celeste", hex: "#8BA7A1", uso: "Fondo principal · Instagram · Identidad base", claro: false },
  { nombre: "Azul Noche", hex: "#1F2A44", uso: "Meditaciones de dormir · Cielo nocturno · Profundidad", claro: true },
  { nombre: "Púrpura Profundo", hex: "#5A4A6E", uso: "Meditaciones especiales · Momentos introspectivos", claro: true },
  { nombre: "Rosa Empolvado", hex: "#CDAAA6", uso: "Acentos · Piezas suaves · Correspondencia futura", claro: false },
  { nombre: "Marfil / Lino", hex: "#F2EDE6", uso: "Tarjetas · Texto sobre fondos oscuros · Papel algodón", claro: false },
  { nombre: "Arena Cálida", hex: "#DCCDB7", uso: "Texturas · Fondos cálidos · Elementos de transición", claro: false },
  { nombre: "Oro Metálico", hex: "#C8A85D", uso: "Luna · Estrellas · Hilo · Bordados · Detalles premium", claro: false },
];

const viaje = [
  { num: "01", nombre: "Semilla", desc: "El comienzo invisible de todo." },
  { num: "02", nombre: "Brote", desc: "Algo empieza a moverse dentro." },
  { num: "03", nombre: "Primeras hojas", desc: "El cuerpo siente los cambios." },
  { num: "04", nombre: "Flor", desc: "El vientre florece y se muestra." },
  { num: "05", nombre: "Luna creciente", desc: "Intuición, presencia y poder." },
  { num: "06", nombre: "Constelación", desc: "Conexión profunda con el bebé." },
  { num: "07", nombre: "Mundo", desc: "Todo está listo para llegar." },
  { num: "08", nombre: "Nacimiento", desc: "Nació una nueva estrella en tu cielo." },
];

const frases = [
  "Crear un espacio donde la mamá pueda conectar consigo misma y, desde ese lugar, conectar con su bebé.",
  "Todo en Alma Luna debe sentirse como si pudiera tocarse.",
  "La belleza también es una forma de cuidado.",
  "Una mamá acompañada puede acompañar mejor.",
  "Nació una nueva estrella en tu cielo.",
  "Nada se crea dos veces.",
  "Nada entra a la Biblioteca sin pasar antes por el Taller.",
];

export default function AtlasPage() {
  return (
    <main className="min-h-screen textura-lino-marfil">

      {/* NAV */}
      <nav className="fixed top-0 left-0 right-0 z-50 border-b border-[#C8A85D]/20 bg-[#F2EDE6]/90 backdrop-blur-sm">
        <div className="max-w-6xl mx-auto px-6 py-3 flex items-center justify-between">
          <span className="letra-titulo text-xl text-[#2C2C2C] tracking-widest uppercase" style={{ letterSpacing: "0.2em" }}>
            Alma Luna
          </span>
          <div className="flex gap-6 text-xs tracking-widest uppercase text-[#2C2C2C]/60 letra-texto">
            <a href="#adn" className="hover:text-[#C8A85D] transition-colors">ADN</a>
            <a href="#paleta" className="hover:text-[#C8A85D] transition-colors">Paleta</a>
            <a href="#tipografia" className="hover:text-[#C8A85D] transition-colors">Tipografía</a>
            <a href="#activos" className="hover:text-[#C8A85D] transition-colors">Activos</a>
            <a href="#viaje" className="hover:text-[#C8A85D] transition-colors">El Viaje</a>
            <Link href="/biblioteca" className="hover:text-[#C8A85D] transition-colors">Biblioteca</Link>
          </div>
        </div>
      </nav>

      {/* PORTADA */}
      <section className="textura-lino min-h-screen flex flex-col items-center justify-center relative pt-16 overflow-hidden">
        {/* Estrellas decorativas */}
        <div className="absolute top-24 left-16 opacity-40"><EstrellaMini /></div>
        <div className="absolute top-40 right-24 opacity-30"><EstrellaMini /></div>
        <div className="absolute bottom-32 left-28 opacity-25"><EstrellaMini /></div>
        <div className="absolute bottom-48 right-16 opacity-35"><EstrellaMini /></div>
        <div className="absolute top-32 left-1/3 opacity-20"><EstrellaMini /></div>

        <div className="text-center px-8 max-w-3xl fade-in">
          <div className="flex justify-center mb-10">
            <Luna size={100} />
          </div>

          <p className="texto-oro letra-titulo text-sm tracking-[0.35em] uppercase mb-4">
            Atlas Maestro de Marca
          </p>

          <h1 className="letra-titulo text-[72px] leading-none text-[#F2EDE6] mb-2" style={{ fontWeight: 300 }}>
            Alma Luna
          </h1>

          <p className="letra-titulo text-2xl text-[#F2EDE6]/70 italic mb-10" style={{ fontWeight: 300 }}>
            Taller de Alma Luna
          </p>

          <div className="flex justify-center mb-10">
            <RamitaLuna />
          </div>

          <p className="letra-texto text-[#F2EDE6]/80 text-base leading-relaxed max-w-lg mx-auto" style={{ fontStyle: "italic" }}>
            &ldquo;Crear un espacio donde la mamá pueda conectar consigo misma y, desde ese lugar, conectar con su bebé.&rdquo;
          </p>
        </div>

        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 opacity-50">
          <div className="flex flex-col items-center gap-2">
            <span className="texto-oro letra-titulo text-xs tracking-widest uppercase">Explorar</span>
            <svg width="1" height="32" viewBox="0 0 1 32"><line x1="0.5" y1="0" x2="0.5" y2="32" stroke="#C8A85D" strokeWidth="1" /></svg>
          </div>
        </div>
      </section>

      {/* ADN */}
      <section id="adn" className="py-24 px-6 max-w-5xl mx-auto">
        <div className="text-center mb-16">
          <p className="texto-oro letra-titulo text-xs tracking-[0.3em] uppercase mb-3">§ 01</p>
          <h2 className="letra-titulo text-5xl text-[#2C2C2C] mb-4" style={{ fontWeight: 300 }}>ADN de la Marca</h2>
          <div className="separador-oro w-48 mx-auto" />
        </div>

        <div className="grid md:grid-cols-2 gap-12 mb-16">
          <div>
            <h3 className="letra-titulo text-2xl text-[#8BA7A1] mb-4" style={{ fontWeight: 400 }}>Qué es Alma Luna</h3>
            <p className="letra-texto text-[#2C2C2C]/80 leading-relaxed text-sm">
              Un universo de meditación, calma y conexión creado para mujeres embarazadas y en el inicio del posparto. No nace como una app médica. Nace como un espacio emocional, sensorial y bello donde una mujer pueda hacer una pausa, respirar, conectar consigo misma y, desde ese lugar, conectar con su bebé.
            </p>
          </div>
          <div>
            <h3 className="letra-titulo text-2xl text-[#8BA7A1] mb-4" style={{ fontWeight: 400 }}>Propósito</h3>
            <p className="letra-texto text-[#2C2C2C]/80 leading-relaxed text-sm">
              Acompañar a la mujer durante el embarazo a través de meditaciones y experiencias sensoriales que le permitan crear momentos de calma, presencia y conexión. Cuando una mamá encuentra un momento para cuidarse y volver a sí misma, también está cuidando a su bebé.
            </p>
          </div>
        </div>

        {/* Somos / No somos */}
        <div className="grid md:grid-cols-2 gap-6 mb-16">
          <div className="tarjeta p-8">
            <h3 className="letra-titulo text-xl text-[#C8A85D] mb-6 tracking-wide">Somos</h3>
            <ul className="space-y-2">
              {["Un espacio de calma", "Una pausa", "Un ritual", "Una experiencia sensorial", "Una biblioteca de meditaciones", "Un universo visual", "Un taller de creación", "Profundamente femenino, pero no cursi", "Espiritual, pero no esotérico barato", "Bello, cálido y elegante"].map(s => (
                <li key={s} className="flex items-start gap-2 text-sm letra-texto text-[#2C2C2C]/75">
                  <EstrellaMini className="mt-0.5 shrink-0" />
                  {s}
                </li>
              ))}
            </ul>
          </div>
          <div className="tarjeta p-8 border-[#CDAAA6]/25">
            <h3 className="letra-titulo text-xl text-[#CDAAA6] mb-6 tracking-wide">No somos</h3>
            <ul className="space-y-2">
              {["Una app médica", "Una guía clínica de embarazo", "Una app de datos duros", "Una marca boho genérica", "Demasiado mística o new age", "Estética digital plana", "Dibujos de bebés", "Saturación de información", "Canva genérico", "Frías o minimalistas"].map(s => (
                <li key={s} className="flex items-start gap-2 text-sm letra-texto text-[#2C2C2C]/55">
                  <span className="text-[#CDAAA6] mt-0 leading-none text-lg shrink-0">—</span>
                  {s}
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Palabras clave */}
        <div className="text-center">
          <h3 className="letra-titulo text-2xl text-[#2C2C2C] mb-8" style={{ fontWeight: 300 }}>Palabras Clave</h3>
          <div className="flex flex-wrap justify-center gap-3">
            {["Conexión", "Calma", "Belleza", "Presencia", "Suavidad", "Luz", "Cuidado", "Tacto", "Respiración", "Intuición", "Maternidad", "Transformación", "Ritmo lento", "Universo", "Taller", "Sensorialidad"].map(p => (
              <span key={p} className="px-4 py-2 border border-[#C8A85D]/30 text-[#2C2C2C]/70 letra-titulo text-sm tracking-wide" style={{ borderRadius: "1px" }}>
                {p}
              </span>
            ))}
          </div>
        </div>
      </section>

      <div className="separador-oro max-w-4xl mx-auto" />

      {/* PALETA */}
      <section id="paleta" className="py-24 px-6 max-w-5xl mx-auto">
        <div className="text-center mb-16">
          <p className="texto-oro letra-titulo text-xs tracking-[0.3em] uppercase mb-3">§ 02</p>
          <h2 className="letra-titulo text-5xl text-[#2C2C2C] mb-4" style={{ fontWeight: 300 }}>Paleta Oficial</h2>
          <div className="separador-oro w-48 mx-auto" />
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {colores.map(c => (
            <div key={c.nombre} className="group">
              <div
                className="w-full aspect-square mb-3 transition-transform group-hover:scale-[1.02]"
                style={{ backgroundColor: c.hex, borderRadius: "2px" }}
              />
              <p className="letra-titulo text-sm font-medium text-[#2C2C2C]" style={{ fontWeight: 500 }}>{c.nombre}</p>
              <p className="letra-texto text-xs text-[#2C2C2C]/50 mb-1">{c.hex}</p>
              <p className="letra-texto text-xs text-[#2C2C2C]/60 leading-snug">{c.uso}</p>
            </div>
          ))}
        </div>

        {/* Fondo oficial */}
        <div className="mt-16 p-8 textura-lino border border-[#C8A85D]/20" style={{ borderRadius: "2px" }}>
          <div className="flex items-start justify-between">
            <div>
              <p className="texto-oro letra-titulo text-xs tracking-[0.25em] uppercase mb-2">Fondo Oficial V1.0</p>
              <h3 className="letra-titulo text-3xl text-[#F2EDE6] mb-3" style={{ fontWeight: 300 }}>Salvia Celeste</h3>
              <p className="letra-texto text-[#F2EDE6]/75 text-sm leading-relaxed max-w-md">
                Base visual de la marca. Textura de lino + pared pintada artesanal. Más azul que verde. Luminoso, mate, atemporal. No redibujarlo. No cambiar su tono. La lectura se resuelve con composición, no decolorando el fondo.
              </p>
            </div>
            <div className="text-right">
              <p className="letra-titulo text-[#F2EDE6]/50 text-xs tracking-widest uppercase">Aproximado</p>
              <p className="texto-oro letra-titulo text-2xl">#8BA7A1</p>
              <p className="letra-texto text-[#F2EDE6]/50 text-xs mt-1">HEX exacto: cuentagotas<br />del archivo maestro</p>
            </div>
          </div>
        </div>
      </section>

      <div className="separador-oro max-w-4xl mx-auto" />

      {/* TIPOGRAFÍA */}
      <section id="tipografia" className="py-24 px-6 max-w-5xl mx-auto">
        <div className="text-center mb-16">
          <p className="texto-oro letra-titulo text-xs tracking-[0.3em] uppercase mb-3">§ 03</p>
          <h2 className="letra-titulo text-5xl text-[#2C2C2C] mb-4" style={{ fontWeight: 300 }}>Sistema Tipográfico</h2>
          <div className="separador-oro w-48 mx-auto" />
        </div>

        <div className="grid md:grid-cols-2 gap-10">
          <div className="tarjeta p-10">
            <p className="texto-oro letra-titulo text-xs tracking-widest uppercase mb-6">Títulos · Display · Portadas</p>
            <p className="letra-titulo text-6xl text-[#2C2C2C] leading-none mb-4" style={{ fontWeight: 300 }}>
              Cormorant
            </p>
            <p className="letra-titulo text-3xl text-[#2C2C2C]/50 italic mb-6" style={{ fontWeight: 300 }}>
              Garamond
            </p>
            <div className="separador-oro mb-6" />
            <p className="letra-titulo text-2xl text-[#8BA7A1]">
              ABCDEFGHIJKLMNOPQRSTUVWXYZ
            </p>
            <p className="letra-titulo text-xl text-[#2C2C2C]/60 mt-2">
              abcdefghijklmnopqrstuvwxyz
            </p>
            <p className="letra-titulo text-4xl text-[#C8A85D] mt-4 italic" style={{ fontWeight: 300 }}>
              Una pausa. Un ritual.
            </p>
          </div>

          <div className="tarjeta p-10">
            <p className="texto-oro letra-titulo text-xs tracking-widest uppercase mb-6">Cuerpo · Descripción · Meditaciones</p>
            <p className="letra-texto text-4xl text-[#2C2C2C] leading-none mb-4">
              Lora
            </p>
            <p className="letra-texto text-xl text-[#2C2C2C]/50 italic mb-6">
              Serif · Cálida · Legible
            </p>
            <div className="separador-oro mb-6" />
            <p className="letra-texto text-sm text-[#2C2C2C]/80 leading-relaxed">
              Acompañar a la mujer durante el embarazo a través de meditaciones y experiencias sensoriales que le permitan crear momentos de calma, presencia y conexión con su bebé.
            </p>
            <p className="letra-texto text-sm text-[#2C2C2C]/50 mt-4 italic leading-relaxed">
              &ldquo;Deja que la superficie que te sostiene cargue tu cuerpo. Inhala... exhala.&rdquo;
            </p>
          </div>
        </div>

        <div className="mt-8 p-6 tarjeta">
          <p className="letra-titulo text-center text-sm tracking-widest uppercase text-[#2C2C2C]/50 mb-4">Jerarquía tipográfica</p>
          <div className="space-y-2 text-center">
            <p className="letra-titulo text-5xl text-[#2C2C2C]" style={{ fontWeight: 300 }}>Título H1 — Cormorant 48–72px</p>
            <p className="letra-titulo text-3xl text-[#8BA7A1]" style={{ fontWeight: 300 }}>Subtítulo H2 — Cormorant 32–40px</p>
            <p className="letra-titulo text-xl text-[#C8A85D] italic" style={{ fontWeight: 300 }}>Cita / Frase — Cormorant Italic 18–24px</p>
            <p className="letra-texto text-sm text-[#2C2C2C]/70 leading-relaxed">Cuerpo de texto — Lora Regular 14–16px — Legible, cálida, nunca inferior a 13px</p>
            <p className="letra-titulo text-xs tracking-[0.3em] uppercase text-[#C8A85D]/80">Etiqueta / categoría — Cormorant 11px · tracking 0.3em</p>
          </div>
        </div>
      </section>

      <div className="separador-oro max-w-4xl mx-auto" />

      {/* ACTIVOS VISUALES */}
      <section id="activos" className="py-24 px-6 max-w-5xl mx-auto">
        <div className="text-center mb-16">
          <p className="texto-oro letra-titulo text-xs tracking-[0.3em] uppercase mb-3">§ 04</p>
          <h2 className="letra-titulo text-5xl text-[#2C2C2C] mb-4" style={{ fontWeight: 300 }}>Activos Visuales Oficiales</h2>
          <div className="separador-oro w-48 mx-auto" />
        </div>

        {/* Luna */}
        <div className="grid md:grid-cols-3 gap-6 mb-12">
          <div className="tarjeta p-8 text-center">
            <div className="flex justify-center mb-6">
              <Luna size={80} />
            </div>
            <p className="texto-oro letra-titulo text-xs tracking-widest uppercase mb-2">Luna Oficial V1</p>
            <h3 className="letra-titulo text-xl text-[#2C2C2C] mb-3" style={{ fontWeight: 300 }}>Luna Creciente</h3>
            <p className="letra-texto text-xs text-[#2C2C2C]/60 leading-relaxed">
              Sin rostro · Hilo dorado bordado · Relieve táctil · No infantil · No caricatura · No digital plana
            </p>
          </div>
          <div className="tarjeta p-8 text-center">
            <div className="flex justify-center mb-6">
              <Estrella8 size={64} />
            </div>
            <p className="texto-oro letra-titulo text-xs tracking-widest uppercase mb-2">Estrella Oficial V1</p>
            <h3 className="letra-titulo text-xl text-[#2C2C2C] mb-3" style={{ fontWeight: 300 }}>8 Puntas Dorada</h3>
            <p className="letra-texto text-xs text-[#2C2C2C]/60 leading-relaxed">
              Hilo metálico bordado · Canutillo / chaquira · Con relieve · No brillos digitales · No sparkles genéricos
            </p>
          </div>
          <div className="tarjeta p-8 text-center">
            <div className="flex justify-center items-center mb-6 h-20">
              <div className="grid grid-cols-4 gap-3">
                {Array.from({ length: 8 }).map((_, i) => (
                  <EstrellaMini key={i} />
                ))}
              </div>
            </div>
            <p className="texto-oro letra-titulo text-xs tracking-widest uppercase mb-2">Estrellas Mini</p>
            <h3 className="letra-titulo text-xl text-[#2C2C2C] mb-3" style={{ fontWeight: 300 }}>Puntos Dorados</h3>
            <p className="letra-texto text-xs text-[#2C2C2C]/60 leading-relaxed">
              Como chaquira · Detalles sutiles · Constelaciones · &ldquo;Tu Cielo&rdquo; en la futura app
            </p>
          </div>
        </div>

        {/* Ramitas */}
        <div className="tarjeta p-8 mb-12">
          <p className="texto-oro letra-titulo text-xs tracking-widest uppercase mb-6 text-center">Ramitas Celestes Aprobadas</p>
          <div className="flex flex-col gap-8 items-center">
            <div className="text-center">
              <RamitaCeleste />
              <p className="letra-texto text-xs text-[#2C2C2C]/50 mt-3">Ramita Celeste 01 — Simétrica · Hojas sutiles · Elemento ornamental</p>
            </div>
            <div className="separador-oro w-48" />
            <div className="text-center">
              <RamitaLuna />
              <p className="letra-texto text-xs text-[#2C2C2C]/50 mt-3">Ramita Luna — Luna al centro · Ramitas laterales · Favorita para frases</p>
            </div>
          </div>
        </div>

        {/* Fondos */}
        <div className="mb-8">
          <p className="texto-oro letra-titulo text-xs tracking-widest uppercase mb-6 text-center">Sistema de Fondos Oficiales</p>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
            {[
              { nombre: "Salvia Celeste", clase: "textura-lino", texto: "claro" },
              { nombre: "Marfil / Lino", clase: "textura-lino-marfil", texto: "oscuro" },
              { nombre: "Azul Noche", clase: "textura-noche", texto: "claro" },
              { nombre: "Púrpura Profundo", bg: "#5A4A6E", texto: "claro" },
            ].map(f => (
              <div
                key={f.nombre}
                className={`aspect-video flex items-center justify-center ${f.clase || ""}`}
                style={{ backgroundColor: f.bg || undefined, borderRadius: "2px" }}
              >
                <span
                  className={`letra-titulo text-xs tracking-wide text-center px-2 ${f.texto === "claro" ? "text-[#F2EDE6]/80" : "text-[#2C2C2C]/60"}`}
                >
                  {f.nombre}
                </span>
              </div>
            ))}
          </div>
          <p className="letra-texto text-xs text-[#2C2C2C]/50 text-center mt-4">
            Los fondos existen en lino y terciopelo. Cambiar textura crea variedad sin perder identidad.
          </p>
        </div>
      </section>

      <div className="separador-oro max-w-4xl mx-auto" />

      {/* EL VIAJE */}
      <section id="viaje" className="py-24 px-6 max-w-5xl mx-auto">
        <div className="text-center mb-16">
          <p className="texto-oro letra-titulo text-xs tracking-[0.3em] uppercase mb-3">§ 05</p>
          <h2 className="letra-titulo text-5xl text-[#2C2C2C] mb-4" style={{ fontWeight: 300 }}>El Viaje</h2>
          <p className="letra-texto text-sm text-[#2C2C2C]/60 italic max-w-sm mx-auto">
            8 etapas simbólicas del embarazo. Algo pequeño va creciendo hasta convertirse en un mundo.
          </p>
          <div className="separador-oro w-48 mx-auto mt-6" />
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {viaje.map((etapa, i) => (
            <div key={etapa.num} className="tarjeta p-6 text-center group hover:border-[#C8A85D]/50 transition-colors">
              <p className="texto-oro letra-titulo text-xs tracking-widest mb-3">{etapa.num}</p>
              <div className="flex justify-center mb-3">
                {i < 4 ? (
                  <EstrellaMini />
                ) : (
                  <Estrella8 size={20} />
                )}
              </div>
              <h3 className="letra-titulo text-lg text-[#2C2C2C] mb-2" style={{ fontWeight: 400 }}>{etapa.nombre}</h3>
              <p className="letra-texto text-xs text-[#2C2C2C]/55 leading-relaxed">{etapa.desc}</p>
            </div>
          ))}
        </div>
      </section>

      <div className="separador-oro max-w-4xl mx-auto" />

      {/* FRASES DEL ATLAS */}
      <section className="py-24 textura-noche">
        <div className="max-w-4xl mx-auto px-6">
          <div className="text-center mb-16">
            <p className="texto-oro letra-titulo text-xs tracking-[0.3em] uppercase mb-3">§ 06</p>
            <h2 className="letra-titulo text-5xl text-[#F2EDE6] mb-4" style={{ fontWeight: 300 }}>Frases del Atlas</h2>
            <div className="separador-oro w-48 mx-auto" />
          </div>
          <div className="space-y-8">
            {frases.map((f, i) => (
              <div key={i} className="flex gap-6 items-start">
                <EstrellaMini className="shrink-0 mt-1" />
                <p className={`letra-titulo text-[#F2EDE6]/85 leading-relaxed ${i === 0 ? "text-2xl italic" : "text-lg"}`} style={{ fontWeight: 300 }}>
                  &ldquo;{f}&rdquo;
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* MEDITACIONES */}
      <section className="py-24 px-6 max-w-5xl mx-auto">
        <div className="text-center mb-16">
          <p className="texto-oro letra-titulo text-xs tracking-[0.3em] uppercase mb-3">§ 07</p>
          <h2 className="letra-titulo text-5xl text-[#2C2C2C] mb-4" style={{ fontWeight: 300 }}>Primera Biblioteca de Meditaciones</h2>
          <p className="letra-texto text-sm text-[#2C2C2C]/60 italic">Fase 1 · Spotify</p>
          <div className="separador-oro w-48 mx-auto mt-6" />
        </div>
        <div className="grid md:grid-cols-3 gap-4">
          {[
            { titulo: "Bienvenida a Alma Luna", dur: "4 min", tipo: "Apertura" },
            { titulo: "Conectar con tu bebé", dur: "14 min", tipo: "Conexión" },
            { titulo: "Respiración consciente", dur: "8 min", tipo: "Calma" },
            { titulo: "Dormir profundamente", dur: "16 min + música", tipo: "Dormir" },
            { titulo: "Soltar el miedo", dur: "12 min", tipo: "Soltar" },
            { titulo: "Siesta de embarazo", dur: "20 min", tipo: "Descanso" },
          ].map(m => (
            <div key={m.titulo} className="tarjeta p-6 flex items-start gap-4">
              <div className="w-8 h-8 flex items-center justify-center shrink-0 mt-0.5">
                <Luna size={32} />
              </div>
              <div>
                <p className="texto-oro letra-titulo text-xs tracking-widest uppercase mb-1">{m.tipo}</p>
                <h3 className="letra-titulo text-base text-[#2C2C2C] mb-1" style={{ fontWeight: 400 }}>{m.titulo}</h3>
                <p className="letra-texto text-xs text-[#2C2C2C]/50">{m.dur}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Estructura de meditación */}
        <div className="mt-12 tarjeta p-8">
          <p className="texto-oro letra-titulo text-xs tracking-widest uppercase mb-6 text-center">Estructura Base · Todas las Meditaciones</p>
          <div className="grid md:grid-cols-2 gap-6">
            <ol className="space-y-2">
              {[
                "10–15 seg de música · sin saludo",
                "Respiración: Inhala… exhala…",
                "Soltar el cuerpo",
                "\"Deja que la superficie te sostenga\"",
                "Semana de embarazo · tamaño del bebé",
                "Visualización",
              ].map((p, i) => (
                <li key={i} className="flex gap-3 text-sm letra-texto text-[#2C2C2C]/70">
                  <span className="texto-oro letra-titulo text-xs mt-0.5">{String(i + 1).padStart(2, "0")}</span>
                  {p}
                </li>
              ))}
            </ol>
            <ol className="space-y-2" start={7}>
              {[
                "Hilo de luz corazón mamá → bebé",
                "Afirmación",
                "Voz se apaga suavemente",
                "Música continúa",
                "Cierre suave, sin despertar brusco",
              ].map((p, i) => (
                <li key={i} className="flex gap-3 text-sm letra-texto text-[#2C2C2C]/70">
                  <span className="texto-oro letra-titulo text-xs mt-0.5">{String(i + 7).padStart(2, "0")}</span>
                  {p}
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      <div className="separador-oro max-w-4xl mx-auto" />

      {/* ROADMAP */}
      <section className="py-24 px-6 max-w-5xl mx-auto">
        <div className="text-center mb-16">
          <p className="texto-oro letra-titulo text-xs tracking-[0.3em] uppercase mb-3">§ 08</p>
          <h2 className="letra-titulo text-5xl text-[#2C2C2C] mb-4" style={{ fontWeight: 300 }}>Roadmap</h2>
          <div className="separador-oro w-48 mx-auto" />
        </div>
        <div className="grid md:grid-cols-4 gap-6">
          {[
            {
              fase: "Fase 1", titulo: "Nacimiento", color: "#C8A85D",
              items: ["Atlas de marca", "Identidad visual", "Biblioteca de activos", "Primeras meditaciones", "Spotify", "Instagram"]
            },
            {
              fase: "Fase 2", titulo: "Expansión", color: "#8BA7A1",
              items: ["YouTube", "Meditaciones largas", "Música", "Paisajes sonoros", "Videos visuales"]
            },
            {
              fase: "Fase 3", titulo: "App", color: "#5A4A6E",
              items: ["App Alma Luna", "Tu Cielo", "Semanas del embarazo", "Conexión diaria", "Biblioteca en app"]
            },
            {
              fase: "Fase 4", titulo: "Universo", color: "#CDAAA6",
              items: ["Correspondencia física", "Journal", "Oráculo", "Papelería", "Productos físicos", "Comunidad"]
            },
          ].map(f => (
            <div key={f.fase} className="tarjeta p-6">
              <p className="letra-titulo text-xs tracking-widest uppercase mb-1" style={{ color: f.color }}>{f.fase}</p>
              <h3 className="letra-titulo text-2xl text-[#2C2C2C] mb-4" style={{ fontWeight: 300 }}>{f.titulo}</h3>
              <div className="h-px mb-4" style={{ background: `linear-gradient(90deg, ${f.color}, transparent)` }} />
              <ul className="space-y-1.5">
                {f.items.map(item => (
                  <li key={item} className="text-xs letra-texto text-[#2C2C2C]/65 flex items-start gap-2">
                    <span style={{ color: f.color }} className="shrink-0">·</span>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      {/* FOOTER */}
      <footer className="textura-lino py-16 px-6 text-center">
        <div className="flex justify-center mb-6">
          <Luna size={48} />
        </div>
        <p className="letra-titulo text-2xl text-[#F2EDE6] mb-2" style={{ fontWeight: 300 }}>Alma Luna</p>
        <p className="letra-texto text-xs text-[#F2EDE6]/50 mb-6">Taller de Alma Luna · Atlas Maestro de Marca V1</p>
        <RamitaCeleste className="mx-auto" />
        <p className="letra-texto text-xs text-[#F2EDE6]/40 mt-6 italic">
          &ldquo;Nada entra a la Biblioteca sin pasar antes por el Taller.&rdquo;
        </p>
        <div className="mt-8">
          <Link href="/biblioteca" className="inline-block px-6 py-3 border border-[#C8A85D]/50 texto-oro letra-titulo text-xs tracking-widest uppercase hover:border-[#C8A85D] transition-colors">
            Ir a la Biblioteca →
          </Link>
        </div>
      </footer>

    </main>
  );
}
