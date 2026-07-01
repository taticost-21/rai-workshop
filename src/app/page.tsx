import Link from "next/link";
import { Luna } from "@/components/alma/Luna";
import { Estrella8, EstrellaMini } from "@/components/alma/Estrella";
import { RamitaCeleste, RamitaLuna } from "@/components/alma/Ramita";

const colores = [
  { nombre: "Salvia Celeste", hex: "#8BA7A1", uso: "Fondo principal · Identidad base · Instagram", claro: false },
  { nombre: "Azul Noche", hex: "#1F2A44", uso: "Meditaciones de dormir · Cielo nocturno", claro: true },
  { nombre: "Púrpura Profundo", hex: "#5A4A6E", uso: "Meditaciones especiales · Momentos introspectivos", claro: true },
  { nombre: "Rosa Empolvado", hex: "#CDAAA6", uso: "Acentos · Piezas suaves · Correspondencia futura", claro: false },
  { nombre: "Marfil / Lino", hex: "#F2EDE6", uso: "Tarjetas · Texto sobre fondos oscuros · Papel algodón", claro: false },
  { nombre: "Arena Cálida", hex: "#DCCDB7", uso: "Texturas · Fondos cálidos · Transiciones", claro: false },
  { nombre: "Oro Metálico", hex: "#C8A85D", uso: "Luna · Estrellas · Hilo · Bordados · Premium", claro: false },
];

const decisionesCongeladas = [
  {
    num: "D.01",
    titulo: "Frase Central",
    cita: "Crear un espacio donde la mamá pueda conectar consigo misma y, desde ese lugar, conectar con su bebé.",
    regla: "Esta frase guía absolutamente todo: diseño, producto, tono, contenido, meditaciones, Instagram, app y cualquier expansión futura.",
  },
  {
    num: "D.02",
    titulo: "Principio Sensorial",
    cita: "Todo en Alma Luna debe sentirse como si pudiera tocarse.",
    regla: "La marca no busca verse digital. Busca sentirse humana, artesanal y táctil. Bordado, cosido, grabado, pintado a mano. Cada elemento debe despertar el deseo de tocar.",
  },
  {
    num: "D.03",
    titulo: "Valor Oficial",
    cita: "La belleza también es una forma de cuidado.",
    regla: "La belleza no es un adorno. Cada decisión debe preguntarse: ¿Esto se siente bello? Alma Luna debe ser bella porque la belleza también calma, acompaña y sostiene.",
  },
  {
    num: "D.04",
    titulo: "Fondo Oficial V1.0 — Salvia Celeste",
    cita: "No redibujarlo. No reinterpretarlo. No cambiar su tono.",
    regla: "No hacerlo más verde. No hacerlo más gris. No decolorarlo para mejorar lectura. La lectura se resuelve con composición, tarjetas sutiles, espacio y jerarquía.",
  },
  {
    num: "D.05",
    titulo: "Luna Oficial",
    cita: "Luna creciente. Sin rostro. Bordada. Hilo dorado. No infantil.",
    regla: "La luna con cara queda descartada. La luna con estrellas colgantes puede existir como recurso secundario (meditaciones de dormir, separadores), pero no como logo principal.",
  },
  {
    num: "D.06",
    titulo: "Estrellas Oficiales",
    cita: "Doradas. Hilo metálico. Bordadas. Ocho puntas. Con relieve.",
    regla: "Como canutillo o chaquira. No brillos digitales. No sparkles genéricos. Solo hilo de oro bordado con relieve táctil.",
  },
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
  "Queremos crear una experiencia que se sienta con todos los sentidos.",
  "La belleza también es una forma de cuidado.",
  "Una mamá acompañada puede acompañar mejor.",
  "No buscamos que una mujer haga más; buscamos que pueda simplemente estar.",
  "Nació una nueva estrella en tu cielo.",
  "Nada se crea dos veces.",
  "Nada entra a la Biblioteca sin pasar antes por el Taller.",
];

const instagramFamilias = [
  { nombre: "Frases", icono: "✦", desc: "Frases cortas, bellas, con mucho aire y espacio." },
  { nombre: "Micro meditaciones", icono: "◑", desc: "Reels de 30–60 seg con respiración y audio guiado." },
  { nombre: "Semanas del embarazo", icono: "◎", desc: "Semana 24 · Tu bebé ya reconoce tu voz." },
  { nombre: "Ciencia explicada bonito", icono: "✧", desc: "Datos suaves, no médicos, no alarmistas." },
  { nombre: "Texturas", icono: "▣", desc: "Lino, terciopelo, hilo, papel, bordado. Sin texto." },
  { nombre: "Taller", icono: "⊞", desc: "Proceso, materiales, bocetos, pruebas. Detrás del escenario." },
  { nombre: "Luna / cielo", icono: "◐", desc: "Piezas visuales sin mucho texto. Solo imagen y luz." },
  { nombre: "Audios", icono: "◉", desc: "Muestras de meditaciones. Invitación a escuchar." },
];

export default function AtlasPage() {
  return (
    <main className="min-h-screen textura-lino-marfil">

      {/* NAV */}
      <nav className="fixed top-0 left-0 right-0 z-50 border-b border-[#C8A85D]/20 bg-[#F2EDE6]/92 backdrop-blur-sm">
        <div className="max-w-6xl mx-auto px-6 h-12 flex items-center justify-between">
          <span className="letra-titulo text-base text-[#2C2C2C] shrink-0" style={{ letterSpacing: "0.18em" }}>
            ALMA LUNA
          </span>
          <div className="flex items-center gap-5 text-[10px] tracking-[0.22em] uppercase text-[#2C2C2C]/55 letra-titulo overflow-x-auto">
            <a href="#adn" className="hover:text-[#C8A85D] transition-colors whitespace-nowrap">ADN</a>
            <a href="#decisiones" className="hover:text-[#C8A85D] transition-colors whitespace-nowrap">Decisiones</a>
            <a href="#paleta" className="hover:text-[#C8A85D] transition-colors whitespace-nowrap">Paleta</a>
            <a href="#tipografia" className="hover:text-[#C8A85D] transition-colors whitespace-nowrap">Tipografía</a>
            <a href="#activos" className="hover:text-[#C8A85D] transition-colors whitespace-nowrap">Activos</a>
            <a href="#taller" className="hover:text-[#C8A85D] transition-colors whitespace-nowrap">El Taller</a>
            <a href="#viaje" className="hover:text-[#C8A85D] transition-colors whitespace-nowrap">El Viaje</a>
            <a href="#meditaciones" className="hover:text-[#C8A85D] transition-colors whitespace-nowrap">Meditaciones</a>
            <a href="#instagram" className="hover:text-[#C8A85D] transition-colors whitespace-nowrap">Instagram</a>
            <a href="#cielo" className="hover:text-[#C8A85D] transition-colors whitespace-nowrap">Tu Cielo</a>
            <a href="#roadmap" className="hover:text-[#C8A85D] transition-colors whitespace-nowrap">Roadmap</a>
            <Link href="/biblioteca" className="text-[#C8A85D] hover:text-[#E2C47A] transition-colors whitespace-nowrap">Biblioteca →</Link>
          </div>
        </div>
      </nav>

      {/* ── PORTADA ── */}
      <section className="textura-lino min-h-screen flex flex-col items-center justify-center relative pt-12 overflow-hidden">
        <div className="absolute top-20 left-14 opacity-30"><EstrellaMini /></div>
        <div className="absolute top-36 right-20 opacity-25"><EstrellaMini /></div>
        <div className="absolute bottom-28 left-24 opacity-20"><EstrellaMini /></div>
        <div className="absolute bottom-44 right-14 opacity-30"><EstrellaMini /></div>
        <div className="absolute top-28 left-2/5 opacity-15"><EstrellaMini /></div>
        <div className="absolute bottom-60 right-1/3 opacity-20"><EstrellaMini /></div>

        <div className="text-center px-8 max-w-3xl fade-in">
          <div className="flex justify-center mb-10">
            <Luna size={110} />
          </div>
          <p className="texto-oro letra-titulo text-xs tracking-[0.38em] uppercase mb-5">Atlas Maestro de Marca</p>
          <h1 className="letra-titulo text-[76px] leading-none text-[#F2EDE6] mb-2" style={{ fontWeight: 300 }}>
            Alma Luna
          </h1>
          <p className="letra-titulo text-2xl text-[#F2EDE6]/65 italic mb-10" style={{ fontWeight: 300 }}>
            Taller de Alma Luna
          </p>
          <div className="flex justify-center mb-10">
            <RamitaLuna />
          </div>
          <p className="letra-texto text-[#F2EDE6]/75 text-base leading-loose max-w-md mx-auto italic">
            &ldquo;Crear un espacio donde la mamá pueda conectar consigo misma y, desde ese lugar, conectar con su bebé.&rdquo;
          </p>
        </div>

        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 opacity-40">
          <span className="texto-oro letra-titulo text-[10px] tracking-[0.3em] uppercase">Explorar</span>
          <svg width="1" height="28" viewBox="0 0 1 28"><line x1="0.5" y1="0" x2="0.5" y2="28" stroke="#C8A85D" strokeWidth="1"/></svg>
        </div>
      </section>

      {/* ── §01 ADN ── */}
      <section id="adn" className="py-24 px-6 max-w-5xl mx-auto">
        <div className="text-center mb-16">
          <p className="texto-oro letra-titulo text-xs tracking-[0.3em] uppercase mb-3">§ 01</p>
          <h2 className="letra-titulo text-5xl text-[#2C2C2C] mb-4" style={{ fontWeight: 300 }}>ADN de la Marca</h2>
          <div className="separador-oro w-48 mx-auto" />
        </div>

        <div className="grid md:grid-cols-2 gap-12 mb-16">
          <div>
            <h3 className="letra-titulo text-2xl text-[#8BA7A1] mb-4" style={{ fontWeight: 400 }}>Qué es Alma Luna</h3>
            <p className="letra-texto text-[#2C2C2C]/75 leading-relaxed text-sm">
              Un universo de meditación, calma y conexión creado para mujeres embarazadas y en el inicio del posparto. No nace como una app médica. Nace como un espacio emocional, sensorial y bello donde una mujer pueda hacer una pausa, respirar, conectar consigo misma y, desde ese lugar, conectar con su bebé.
            </p>
          </div>
          <div>
            <h3 className="letra-titulo text-2xl text-[#8BA7A1] mb-4" style={{ fontWeight: 400 }}>Misión</h3>
            <p className="letra-texto text-[#2C2C2C]/75 leading-relaxed text-sm">
              Acompañar a mujeres embarazadas y en el inicio del posparto con meditaciones, rituales sencillos y experiencias visuales hermosas que las ayuden a conectar consigo mismas, con su cuerpo, con su calma y con su bebé.
            </p>
          </div>
        </div>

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
          <div className="tarjeta p-8">
            <h3 className="letra-titulo text-xl text-[#CDAAA6] mb-6 tracking-wide">No somos</h3>
            <ul className="space-y-2">
              {["Una app médica o guía clínica", "Una app de datos duros", "Una marca boho genérica", "Demasiado mística o new age", "Estética digital plana", "Dibujos de bebés y colores saturados", "Canva genérico", "Frías o minimalistas", "Moralistas o científicas", "Saturación de información"].map(s => (
                <li key={s} className="flex items-start gap-2 text-sm letra-texto text-[#2C2C2C]/55">
                  <span className="text-[#CDAAA6] leading-none text-base shrink-0">—</span>
                  {s}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="text-center">
          <h3 className="letra-titulo text-2xl text-[#2C2C2C] mb-8" style={{ fontWeight: 300 }}>Palabras Clave</h3>
          <div className="flex flex-wrap justify-center gap-3">
            {["Conexión", "Calma", "Belleza", "Presencia", "Suavidad", "Luz", "Cuidado", "Tacto", "Respiración", "Intuición", "Maternidad", "Transformación", "Ritmo lento", "Universo", "Taller", "Sensorialidad"].map(p => (
              <span key={p} className="px-4 py-2 border border-[#C8A85D]/30 text-[#2C2C2C]/65 letra-titulo text-sm tracking-wide" style={{ borderRadius: "1px" }}>
                {p}
              </span>
            ))}
          </div>
        </div>
      </section>

      <div className="separador-oro max-w-4xl mx-auto" />

      {/* ── §02 DECISIONES CONGELADAS ── */}
      <section id="decisiones" className="py-24 textura-noche">
        <div className="max-w-5xl mx-auto px-6">
          <div className="text-center mb-16">
            <p className="texto-oro letra-titulo text-xs tracking-[0.3em] uppercase mb-3">§ 02</p>
            <h2 className="letra-titulo text-5xl text-[#F2EDE6] mb-4" style={{ fontWeight: 300 }}>Decisiones Congeladas</h2>
            <p className="letra-texto text-[#F2EDE6]/50 text-sm italic">Estas decisiones ya están aprobadas. No deben reinterpretarse sin una razón fuerte.</p>
            <div className="separador-oro w-48 mx-auto mt-6" />
          </div>
          <div className="grid md:grid-cols-2 gap-5">
            {decisionesCongeladas.map(d => (
              <div key={d.num} className="border border-[#C8A85D]/20 p-7" style={{ borderRadius: "2px", background: "rgba(31,42,68,0.5)" }}>
                <p className="texto-oro letra-titulo text-xs tracking-widest uppercase mb-3">{d.num}</p>
                <h3 className="letra-titulo text-xl text-[#F2EDE6] mb-3" style={{ fontWeight: 400 }}>{d.titulo}</h3>
                <p className="letra-texto text-[#C8A85D]/90 text-sm italic leading-relaxed mb-3">&ldquo;{d.cita}&rdquo;</p>
                <p className="letra-texto text-[#F2EDE6]/50 text-xs leading-relaxed">{d.regla}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── §03 PALETA ── */}
      <section id="paleta" className="py-24 px-6 max-w-5xl mx-auto">
        <div className="text-center mb-16">
          <p className="texto-oro letra-titulo text-xs tracking-[0.3em] uppercase mb-3">§ 03</p>
          <h2 className="letra-titulo text-5xl text-[#2C2C2C] mb-4" style={{ fontWeight: 300 }}>Paleta Oficial</h2>
          <div className="separador-oro w-48 mx-auto" />
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-14">
          {colores.map(c => (
            <div key={c.nombre} className="group">
              <div className="w-full aspect-square mb-3 transition-transform group-hover:scale-[1.02]" style={{ backgroundColor: c.hex, borderRadius: "2px" }} />
              <p className="letra-titulo text-sm text-[#2C2C2C]" style={{ fontWeight: 500 }}>{c.nombre}</p>
              <p className="letra-texto text-xs text-[#2C2C2C]/45 mb-1 font-mono">{c.hex}</p>
              <p className="letra-texto text-xs text-[#2C2C2C]/55 leading-snug">{c.uso}</p>
            </div>
          ))}
        </div>

        <div className="textura-lino p-8 border border-[#C8A85D]/20" style={{ borderRadius: "2px" }}>
          <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-6">
            <div>
              <p className="texto-oro letra-titulo text-xs tracking-[0.25em] uppercase mb-2">Fondo Oficial V1.0 · Decisión Congelada</p>
              <h3 className="letra-titulo text-3xl text-[#F2EDE6] mb-3" style={{ fontWeight: 300 }}>Salvia Celeste</h3>
              <p className="letra-texto text-[#F2EDE6]/70 text-sm leading-relaxed max-w-md">
                Base visual de la marca. Textura de lino + pared pintada artesanal. Más azul que verde. Luminoso, mate, atemporal, elegante, no digital. No redibujarlo. No cambiar su tono. La lectura se resuelve con composición y jerarquía, nunca decolorando el fondo.
              </p>
            </div>
            <div className="text-left md:text-right shrink-0">
              <p className="letra-titulo text-[#F2EDE6]/40 text-xs tracking-widest uppercase">Referencia aproximada</p>
              <p className="texto-oro letra-titulo text-2xl mt-1">#8BA7A1</p>
              <p className="letra-texto text-[#F2EDE6]/40 text-xs mt-1">HEX exacto: cuentagotas<br />del archivo maestro PNG</p>
            </div>
          </div>
        </div>

        <div className="mt-6 grid grid-cols-2 md:grid-cols-4 gap-3">
          {[
            { nombre: "Lino · Salvia", clase: "textura-lino" },
            { nombre: "Lino · Marfil", clase: "textura-lino-marfil" },
            { nombre: "Lino · Noche", clase: "textura-noche" },
            { nombre: "Lino · Púrpura", bg: "#5A4A6E" },
          ].map(f => (
            <div key={f.nombre} className={`aspect-video flex items-center justify-center ${f.clase || ""}`} style={{ backgroundColor: f.bg, borderRadius: "2px" }}>
              <span className={`letra-titulo text-[10px] tracking-wide text-center px-2 ${f.bg === "#5A4A6E" || f.clase === "textura-noche" || f.clase === "textura-lino" ? "text-[#F2EDE6]/70" : "text-[#2C2C2C]/55"}`}>{f.nombre}</span>
            </div>
          ))}
        </div>
        <p className="letra-texto text-xs text-[#2C2C2C]/45 text-center mt-3">Los fondos existen en lino y terciopelo. Cambiar la textura crea variedad sin perder identidad.</p>
      </section>

      <div className="separador-oro max-w-4xl mx-auto" />

      {/* ── §04 TIPOGRAFÍA ── */}
      <section id="tipografia" className="py-24 px-6 max-w-5xl mx-auto">
        <div className="text-center mb-16">
          <p className="texto-oro letra-titulo text-xs tracking-[0.3em] uppercase mb-3">§ 04</p>
          <h2 className="letra-titulo text-5xl text-[#2C2C2C] mb-4" style={{ fontWeight: 300 }}>Sistema Tipográfico</h2>
          <div className="separador-oro w-48 mx-auto" />
        </div>

        <div className="grid md:grid-cols-2 gap-8 mb-8">
          <div className="tarjeta p-10">
            <p className="texto-oro letra-titulo text-xs tracking-widest uppercase mb-6">Títulos · Display · Portadas</p>
            <p className="letra-titulo text-6xl text-[#2C2C2C] leading-none mb-3" style={{ fontWeight: 300 }}>Cormorant</p>
            <p className="letra-titulo text-3xl text-[#2C2C2C]/45 italic mb-6" style={{ fontWeight: 300 }}>Garamond</p>
            <div className="separador-oro mb-6" />
            <p className="letra-titulo text-xl text-[#8BA7A1] mb-1">ABCDEFGHIJKLMNOPQRSTUVWXYZ</p>
            <p className="letra-titulo text-lg text-[#2C2C2C]/50 mb-4">abcdefghijklmnopqrstuvwxyz</p>
            <p className="letra-titulo text-4xl text-[#C8A85D] italic" style={{ fontWeight: 300 }}>Una pausa. Un ritual.</p>
          </div>
          <div className="tarjeta p-10">
            <p className="texto-oro letra-titulo text-xs tracking-widest uppercase mb-6">Cuerpo · Descripción · Meditaciones</p>
            <p className="letra-texto text-5xl text-[#2C2C2C] leading-none mb-3">Lora</p>
            <p className="letra-texto text-xl text-[#2C2C2C]/45 italic mb-6">Serif · Cálida · Legible</p>
            <div className="separador-oro mb-6" />
            <p className="letra-texto text-sm text-[#2C2C2C]/75 leading-relaxed mb-4">Acompañar a la mujer durante el embarazo a través de meditaciones y experiencias sensoriales que le permitan crear momentos de calma, presencia y conexión con su bebé.</p>
            <p className="letra-texto text-sm text-[#2C2C2C]/45 italic leading-relaxed">&ldquo;Deja que la superficie que te sostiene cargue tu cuerpo. Inhala… exhala.&rdquo;</p>
          </div>
        </div>

        <div className="tarjeta p-8">
          <p className="letra-titulo text-center text-xs tracking-widest uppercase text-[#2C2C2C]/40 mb-6">Jerarquía tipográfica completa</p>
          <div className="space-y-3 text-center">
            <p className="letra-titulo text-5xl text-[#2C2C2C]" style={{ fontWeight: 300 }}>H1 Cormorant — 48–72px · light</p>
            <p className="letra-titulo text-3xl text-[#8BA7A1]" style={{ fontWeight: 300 }}>H2 Cormorant — 32–40px · light</p>
            <p className="letra-titulo text-xl text-[#C8A85D] italic" style={{ fontWeight: 300 }}>Cita · Cormorant Italic — 18–24px</p>
            <p className="letra-texto text-sm text-[#2C2C2C]/65 leading-relaxed">Cuerpo Lora Regular — 14–16px — Legible, cálida, nunca inferior a 13px</p>
            <p className="letra-titulo text-[10px] tracking-[0.32em] uppercase text-[#C8A85D]/75">Etiqueta · Cormorant — 10–11px · tracking 0.3em</p>
          </div>
        </div>
      </section>

      <div className="separador-oro max-w-4xl mx-auto" />

      {/* ── §05 ACTIVOS VISUALES ── */}
      <section id="activos" className="py-24 px-6 max-w-5xl mx-auto">
        <div className="text-center mb-16">
          <p className="texto-oro letra-titulo text-xs tracking-[0.3em] uppercase mb-3">§ 05</p>
          <h2 className="letra-titulo text-5xl text-[#2C2C2C] mb-4" style={{ fontWeight: 300 }}>Activos Visuales Oficiales</h2>
          <div className="separador-oro w-48 mx-auto" />
        </div>

        <div className="grid md:grid-cols-3 gap-6 mb-10">
          <div className="tarjeta p-8 text-center">
            <div className="flex justify-center mb-6"><Luna size={80} /></div>
            <p className="texto-oro letra-titulo text-xs tracking-widest uppercase mb-2">Luna Oficial V1</p>
            <h3 className="letra-titulo text-xl text-[#2C2C2C] mb-3" style={{ fontWeight: 300 }}>Luna Creciente</h3>
            <p className="letra-texto text-xs text-[#2C2C2C]/55 leading-relaxed">Sin rostro · Hilo dorado bordado · Relieve táctil · No infantil · No caricatura · No digital plana</p>
          </div>
          <div className="tarjeta p-8 text-center">
            <div className="flex justify-center mb-6"><Estrella8 size={64} /></div>
            <p className="texto-oro letra-titulo text-xs tracking-widest uppercase mb-2">Estrella Oficial V1</p>
            <h3 className="letra-titulo text-xl text-[#2C2C2C] mb-3" style={{ fontWeight: 300 }}>8 Puntas Dorada</h3>
            <p className="letra-texto text-xs text-[#2C2C2C]/55 leading-relaxed">Hilo metálico bordado · Canutillo · Con relieve · No brillos digitales · No sparkles genéricos</p>
          </div>
          <div className="tarjeta p-8 text-center">
            <div className="flex justify-center items-center mb-6 h-16">
              <div className="grid grid-cols-4 gap-2">
                {Array.from({ length: 8 }).map((_, i) => <EstrellaMini key={i} />)}
              </div>
            </div>
            <p className="texto-oro letra-titulo text-xs tracking-widest uppercase mb-2">Estrellas Mini</p>
            <h3 className="letra-titulo text-xl text-[#2C2C2C] mb-3" style={{ fontWeight: 300 }}>Puntos Dorados</h3>
            <p className="letra-texto text-xs text-[#2C2C2C]/55 leading-relaxed">Como chaquira · Detalles sutiles · Constelaciones · &ldquo;Tu Cielo&rdquo; en la futura app</p>
          </div>
        </div>

        <div className="tarjeta p-8">
          <p className="texto-oro letra-titulo text-xs tracking-widest uppercase mb-6 text-center">Ramitas Celestes Aprobadas</p>
          <div className="flex flex-col gap-8 items-center">
            <div className="text-center">
              <RamitaCeleste />
              <p className="letra-texto text-xs text-[#2C2C2C]/45 mt-3">Ramita Celeste 01 — Simétrica · Hojas sutiles · Detalle ornamental entre frases</p>
            </div>
            <div className="separador-oro w-48" />
            <div className="text-center">
              <RamitaLuna />
              <p className="letra-texto text-xs text-[#2C2C2C]/45 mt-3">Ramita Luna — Luna al centro · Favorita para separar frases en posts y portadas</p>
            </div>
          </div>
        </div>
      </section>

      <div className="separador-oro max-w-4xl mx-auto" />

      {/* ── §06 EL TALLER ── */}
      <section id="taller" className="py-24 px-6 max-w-5xl mx-auto">
        <div className="text-center mb-16">
          <p className="texto-oro letra-titulo text-xs tracking-[0.3em] uppercase mb-3">§ 06</p>
          <h2 className="letra-titulo text-5xl text-[#2C2C2C] mb-4" style={{ fontWeight: 300 }}>El Taller</h2>
          <p className="letra-texto text-sm text-[#2C2C2C]/55 italic max-w-sm mx-auto">La estructura interna del proyecto. Tres espacios distintos con reglas propias.</p>
          <div className="separador-oro w-48 mx-auto mt-6" />
        </div>

        <div className="grid md:grid-cols-3 gap-6 mb-12">
          {[
            {
              nombre: "El Atlas",
              color: "#C8A85D",
              desc: "La memoria del proyecto. Aquí viven las decisiones congeladas, la filosofía, el ADN, las reglas visuales y todo lo que define qué es Alma Luna.",
              regla: "Todo lo que ya fue decidido.",
            },
            {
              nombre: "El Taller",
              color: "#8BA7A1",
              desc: "El lugar de experimentación. Aquí se prueban ideas, bocetos, fondos, íconos, materiales y versiones. Nada que esté aquí es oficial todavía.",
              regla: "Nada entra a la Biblioteca sin pasar antes por aquí.",
            },
            {
              nombre: "La Biblioteca",
              color: "#5A4A6E",
              desc: "La colección oficial de recursos aprobados. Aquí solo entran activos finales: fondos, lunas, estrellas, ramitas, texturas, tipografías, mockups.",
              regla: "Nada se crea dos veces.",
            },
          ].map(t => (
            <div key={t.nombre} className="tarjeta p-8">
              <div className="w-8 h-px mb-6" style={{ background: t.color }} />
              <h3 className="letra-titulo text-2xl text-[#2C2C2C] mb-4" style={{ fontWeight: 300 }}>{t.nombre}</h3>
              <p className="letra-texto text-sm text-[#2C2C2C]/65 leading-relaxed mb-6">{t.desc}</p>
              <div className="border-t border-[#C8A85D]/15 pt-4">
                <p className="letra-titulo text-xs italic" style={{ color: t.color }}>{t.regla}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="textura-lino p-8 text-center" style={{ borderRadius: "2px" }}>
          <p className="letra-texto text-[#F2EDE6]/60 text-xs uppercase tracking-widest mb-4">Reglas de la Estructura</p>
          <div className="flex flex-col md:flex-row justify-center gap-8 md:gap-16">
            {[
              "Nada entra a la Biblioteca sin pasar antes por el Taller.",
              "Nada se crea dos veces. Si existe aprobado, se reutiliza.",
              "El Atlas es la memoria. No se improvisa sobre él.",
            ].map((r, i) => (
              <div key={i} className="flex items-start gap-2 text-left max-w-[200px]">
                <EstrellaMini className="shrink-0 mt-0.5" />
                <p className="letra-texto text-[#F2EDE6]/70 text-sm leading-relaxed">{r}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-8 p-6 tarjeta">
          <p className="texto-oro letra-titulo text-xs tracking-widest uppercase mb-4 text-center">En el Taller hay</p>
          <div className="flex flex-wrap justify-center gap-3">
            {["Materiales", "Texturas", "Hilos", "Pruebas", "Bocetos", "Papeles", "Bordados", "Cartas", "Audios", "Lunas", "Estrellas", "El Atlas abierto", "Ideas futuras"].map(item => (
              <span key={item} className="px-3 py-1.5 border border-[#C8A85D]/25 letra-titulo text-xs tracking-wide text-[#2C2C2C]/60" style={{ borderRadius: "1px" }}>{item}</span>
            ))}
          </div>
          <p className="letra-texto text-xs text-[#2C2C2C]/45 text-center mt-4 italic">Instagram debe sentirse como una ventana al Taller. Cada publicación, un pequeño vistazo a ese universo.</p>
        </div>
      </section>

      <div className="separador-oro max-w-4xl mx-auto" />

      {/* ── §07 EL VIAJE ── */}
      <section id="viaje" className="py-24 px-6 max-w-5xl mx-auto">
        <div className="text-center mb-16">
          <p className="texto-oro letra-titulo text-xs tracking-[0.3em] uppercase mb-3">§ 07</p>
          <h2 className="letra-titulo text-5xl text-[#2C2C2C] mb-4" style={{ fontWeight: 300 }}>El Viaje</h2>
          <p className="letra-texto text-sm text-[#2C2C2C]/55 italic max-w-xs mx-auto">8 etapas simbólicas del embarazo. Algo pequeño va creciendo hasta convertirse en un mundo.</p>
          <div className="separador-oro w-48 mx-auto mt-6" />
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {viaje.map((etapa, i) => (
            <div key={etapa.num} className="tarjeta p-6 text-center hover:border-[#C8A85D]/50 transition-colors">
              <p className="texto-oro letra-titulo text-xs tracking-widest mb-3">{etapa.num}</p>
              <div className="flex justify-center mb-3">
                {i < 4 ? <EstrellaMini /> : <Estrella8 size={20} />}
              </div>
              <h3 className="letra-titulo text-lg text-[#2C2C2C] mb-2" style={{ fontWeight: 400 }}>{etapa.nombre}</h3>
              <p className="letra-texto text-xs text-[#2C2C2C]/50 leading-relaxed">{etapa.desc}</p>
            </div>
          ))}
        </div>
      </section>

      <div className="separador-oro max-w-4xl mx-auto" />

      {/* ── §08 MEDITACIONES + TONO ── */}
      <section id="meditaciones" className="py-24 px-6 max-w-5xl mx-auto">
        <div className="text-center mb-16">
          <p className="texto-oro letra-titulo text-xs tracking-[0.3em] uppercase mb-3">§ 08</p>
          <h2 className="letra-titulo text-5xl text-[#2C2C2C] mb-4" style={{ fontWeight: 300 }}>Meditaciones</h2>
          <p className="letra-texto text-sm text-[#2C2C2C]/55 italic">Fase 1 · Spotify · 4–6 meditaciones de alta calidad</p>
          <div className="separador-oro w-48 mx-auto mt-6" />
        </div>

        <div className="grid md:grid-cols-3 gap-4 mb-12">
          {[
            { titulo: "Bienvenida a Alma Luna", dur: "4 min", tipo: "Apertura" },
            { titulo: "Conectar con tu bebé", dur: "14 min", tipo: "Conexión" },
            { titulo: "Respiración consciente", dur: "8 min", tipo: "Calma" },
            { titulo: "Dormir profundamente", dur: "16 min + música", tipo: "Dormir" },
            { titulo: "Soltar el miedo", dur: "12 min", tipo: "Soltar" },
            { titulo: "Siesta de embarazo", dur: "20 min", tipo: "Descanso" },
          ].map(m => (
            <div key={m.titulo} className="tarjeta p-5 flex items-start gap-4">
              <div className="shrink-0 mt-0.5"><Luna size={28} /></div>
              <div>
                <p className="texto-oro letra-titulo text-[10px] tracking-widest uppercase mb-1">{m.tipo}</p>
                <h3 className="letra-titulo text-sm text-[#2C2C2C] mb-0.5" style={{ fontWeight: 400 }}>{m.titulo}</h3>
                <p className="letra-texto text-xs text-[#2C2C2C]/45">{m.dur}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          <div className="tarjeta p-8">
            <p className="texto-oro letra-titulo text-xs tracking-widest uppercase mb-6">Estructura Base · Todas las Meditaciones</p>
            <ol className="space-y-2">
              {[
                "10–15 seg de música — sin saludo largo",
                "Respiración: Inhala… exhala… (varias veces)",
                "Soltar el cuerpo",
                "\"Deja que la superficie te sostenga\"",
                "Semana de embarazo · tamaño del bebé",
                "Visualización",
                "Hilo de luz: corazón mamá → bebé",
                "Afirmación",
                "Voz se apaga suavemente",
                "Música continúa",
                "Cierre suave, sin despertar brusco",
              ].map((p, i) => (
                <li key={i} className="flex gap-3 text-xs letra-texto text-[#2C2C2C]/65">
                  <span className="texto-oro letra-titulo text-[10px] mt-0.5 shrink-0">{String(i + 1).padStart(2, "0")}</span>
                  {p}
                </li>
              ))}
            </ol>
          </div>

          <div className="tarjeta p-8">
            <p className="texto-oro letra-titulo text-xs tracking-widest uppercase mb-6">Tono de Voz · Reglas</p>
            <div className="space-y-3">
              {[
                { label: "Es", items: ["Suave", "Lento", "Cálido", "Maternal", "Elegante", "Presente"] },
                { label: "No es", items: ["Cursi", "Exageradamente espiritual", "Demasiado clínico", "Infantil", "Con porras", "Motivacional intensa"] },
              ].map(grupo => (
                <div key={grupo.label}>
                  <p className="letra-titulo text-xs tracking-widest uppercase mb-2" style={{ color: grupo.label === "Es" ? "#C8A85D" : "#CDAAA6" }}>{grupo.label}</p>
                  <div className="flex flex-wrap gap-2">
                    {grupo.items.map(item => (
                      <span key={item} className="px-2.5 py-1 border text-xs letra-texto" style={{ borderRadius: "1px", borderColor: grupo.label === "Es" ? "rgba(200,168,93,0.3)" : "rgba(205,170,166,0.3)", color: grupo.label === "Es" ? "#2C2C2C" : "#2C2C2C", opacity: grupo.label === "Es" ? 0.8 : 0.55 }}>{item}</span>
                    ))}
                  </div>
                </div>
              ))}
              <div className="separador-oro mt-4 mb-4" />
              <div>
                <p className="texto-oro letra-titulo text-xs tracking-widest uppercase mb-2">Duraciones</p>
                <ul className="space-y-1">
                  {["Meditaciones cortas: 3–4 min", "Meditaciones largas: 12–16 min", "Meditaciones de dormir: +5–10 min de música al final", "Música extendida: hasta 2 horas para dormir"].map(d => (
                    <li key={d} className="letra-texto text-xs text-[#2C2C2C]/55 flex gap-2">
                      <EstrellaMini className="shrink-0 mt-0.5" />{d}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      <div className="separador-oro max-w-4xl mx-auto" />

      {/* ── §09 INSTAGRAM ── */}
      <section id="instagram" className="py-24 px-6 max-w-5xl mx-auto">
        <div className="text-center mb-16">
          <p className="texto-oro letra-titulo text-xs tracking-[0.3em] uppercase mb-3">§ 09</p>
          <h2 className="letra-titulo text-5xl text-[#2C2C2C] mb-4" style={{ fontWeight: 300 }}>Instagram</h2>
          <p className="letra-texto text-sm text-[#2C2C2C]/55 italic max-w-sm mx-auto">Instagram no es solo marketing. Es parte de la experiencia de Alma Luna. Debe sentirse como abrir la app o entrar al Taller.</p>
          <div className="separador-oro w-48 mx-auto mt-6" />
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-12">
          {instagramFamilias.map(f => (
            <div key={f.nombre} className="tarjeta p-5">
              <span className="texto-oro letra-titulo text-xl block mb-3">{f.icono}</span>
              <h3 className="letra-titulo text-base text-[#2C2C2C] mb-2" style={{ fontWeight: 400 }}>{f.nombre}</h3>
              <p className="letra-texto text-xs text-[#2C2C2C]/55 leading-relaxed">{f.desc}</p>
            </div>
          ))}
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          <div className="tarjeta p-8">
            <p className="texto-oro letra-titulo text-xs tracking-widest uppercase mb-5">Instagram debe</p>
            <ul className="space-y-2">
              {["Sentirse como abrir Alma Luna o entrar al Taller", "Usar siempre el Fondo Oficial Salvia Celeste", "Tener variedad: frases, visuales, texturas, audios", "Respirar aire y espacio entre elementos", "Sentirse bello, humano y táctil"].map(s => (
                <li key={s} className="flex gap-2 text-sm letra-texto text-[#2C2C2C]/70">
                  <EstrellaMini className="shrink-0 mt-0.5" />{s}
                </li>
              ))}
            </ul>
          </div>
          <div className="tarjeta p-8">
            <p className="letra-titulo text-xs tracking-widest uppercase mb-5 text-[#CDAAA6]">Instagram no debe</p>
            <ul className="space-y-2">
              {["Verse como Canva genérico", "Ser solo frases todos los días", "Usar colores diferentes en cada post", "Saturar de texto", "Generar ansiedad o hablar demasiado médico", "Perder el Fondo Oficial", "Verse como marca infantil"].map(s => (
                <li key={s} className="flex gap-2 text-sm letra-texto text-[#2C2C2C]/50">
                  <span className="text-[#CDAAA6] shrink-0">—</span>{s}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* ── §10 FRASES DEL ATLAS ── */}
      <section className="py-24 textura-noche">
        <div className="max-w-4xl mx-auto px-6">
          <div className="text-center mb-16">
            <p className="texto-oro letra-titulo text-xs tracking-[0.3em] uppercase mb-3">§ 10</p>
            <h2 className="letra-titulo text-5xl text-[#F2EDE6] mb-4" style={{ fontWeight: 300 }}>Frases del Atlas</h2>
            <div className="separador-oro w-48 mx-auto" />
          </div>
          <div className="space-y-8">
            {frases.map((f, i) => (
              <div key={i} className="flex gap-5 items-start">
                <EstrellaMini className="shrink-0 mt-1.5" />
                <p className={`letra-titulo text-[#F2EDE6]/82 leading-relaxed ${i === 0 ? "text-2xl italic" : "text-lg"}`} style={{ fontWeight: 300 }}>
                  &ldquo;{f}&rdquo;
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── §11 TU CIELO ── */}
      <section id="cielo" className="py-24 px-6 max-w-5xl mx-auto">
        <div className="text-center mb-16">
          <p className="texto-oro letra-titulo text-xs tracking-[0.3em] uppercase mb-3">§ 11</p>
          <h2 className="letra-titulo text-5xl text-[#2C2C2C] mb-4" style={{ fontWeight: 300 }}>Tu Cielo</h2>
          <p className="letra-texto text-sm text-[#2C2C2C]/55 italic max-w-sm mx-auto">Una de las ideas más fuertes de la futura app. El cielo personal de cada mamá.</p>
          <div className="separador-oro w-48 mx-auto mt-6" />
        </div>

        <div className="grid md:grid-cols-2 gap-8 items-start">
          {/* Visualización del cielo */}
          <div className="textura-noche p-10 flex flex-col items-center" style={{ borderRadius: "2px", minHeight: "360px" }}>
            <p className="texto-oro letra-titulo text-xs tracking-widest uppercase mb-8 opacity-70">Ejemplo · Semana 18 · 6 meditaciones</p>
            <div className="relative w-full flex-1 flex items-center justify-center" style={{ minHeight: "200px" }}>
              {/* Luna al centro */}
              <div className="absolute" style={{ top: "50%", left: "50%", transform: "translate(-50%,-60%)" }}>
                <Luna size={52} />
              </div>
              {/* Estrellas ganadas */}
              {[
                { x: "20%", y: "20%" }, { x: "75%", y: "18%" },
                { x: "12%", y: "55%" }, { x: "80%", y: "50%" },
                { x: "35%", y: "78%" }, { x: "65%", y: "75%" },
              ].map((pos, i) => (
                <div key={i} className="absolute" style={{ left: pos.x, top: pos.y }}>
                  <EstrellaMini />
                </div>
              ))}
              {/* Estrellas pendientes (más tenues) */}
              {[
                { x: "50%", y: "15%" }, { x: "28%", y: "40%" },
                { x: "70%", y: "35%" },
              ].map((pos, i) => (
                <div key={i} className="absolute opacity-20" style={{ left: pos.x, top: pos.y }}>
                  <EstrellaMini />
                </div>
              ))}
            </div>
            <p className="letra-titulo text-[#F2EDE6]/50 text-xs italic mt-4 text-center">Nació una nueva estrella en tu cielo.</p>
          </div>

          {/* Descripción */}
          <div className="space-y-6">
            <div className="tarjeta p-6">
              <p className="texto-oro letra-titulo text-xs tracking-widest uppercase mb-3">Cómo funciona</p>
              <ul className="space-y-3">
                {[
                  "Empieza casi vacío. Solo la luna. Fondo Azul Noche o Salvia.",
                  "Cada meditación completa suma una estrella al cielo.",
                  "La racha puede perderse. El cielo, nunca.",
                  "Si una mamá deja de meditar varios días, puede reiniciar su racha.",
                  "Nunca pierde las estrellas que ya ganó.",
                ].map((item, i) => (
                  <li key={i} className="flex gap-3 text-sm letra-texto text-[#2C2C2C]/70">
                    <EstrellaMini className="shrink-0 mt-0.5" />{item}
                  </li>
                ))}
              </ul>
            </div>
            <div className="tarjeta p-6">
              <p className="texto-oro letra-titulo text-xs tracking-widest uppercase mb-3">Frase del cielo</p>
              <p className="letra-titulo text-2xl text-[#2C2C2C] italic" style={{ fontWeight: 300 }}>&ldquo;Nació una nueva estrella en tu cielo.&rdquo;</p>
              <p className="letra-texto text-xs text-[#2C2C2C]/45 mt-3 leading-relaxed">Esta frase aparece cada vez que una mamá termina una meditación. Es el momento de recompensa emocional de la app.</p>
            </div>
            <div className="tarjeta p-6">
              <p className="texto-oro letra-titulo text-xs tracking-widest uppercase mb-3">Evolución futura</p>
              <p className="letra-texto text-sm text-[#2C2C2C]/65 leading-relaxed">Además de estrellas, el cielo puede crecer con constelaciones, ramas, flores y pequeños detalles bordados. Debe crecer lentamente. No debe saturarse.</p>
            </div>
          </div>
        </div>
      </section>

      {/* ── §12 CORRESPONDENCIA ── */}
      <section className="py-20 textura-lino">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <p className="texto-oro letra-titulo text-xs tracking-[0.3em] uppercase mb-3">§ 12 · Visión Futura</p>
          <h2 className="letra-titulo text-5xl text-[#F2EDE6] mb-4" style={{ fontWeight: 300 }}>Correspondencia de Alma Luna</h2>
          <p className="letra-texto text-[#F2EDE6]/65 text-sm italic mb-10 max-w-md mx-auto">No llamarla membresía. Llamarla correspondencia. Conecta con dejar un poco la tecnología y regresar al tacto.</p>
          <div className="separador-oro w-48 mx-auto mb-10" />
          <div className="flex flex-wrap justify-center gap-4">
            {["Cartas físicas", "Papel algodón", "Sobres", "Reflexiones", "Afirmaciones", "Meditaciones QR", "Ilustraciones", "Cartas para el bebé", "Envíos mensuales"].map(item => (
              <span key={item} className="px-4 py-2 border border-[#C8A85D]/35 texto-oro letra-titulo text-xs tracking-wide" style={{ borderRadius: "1px" }}>{item}</span>
            ))}
          </div>
        </div>
      </section>

      {/* ── §13 ROADMAP ── */}
      <section id="roadmap" className="py-24 px-6 max-w-5xl mx-auto">
        <div className="text-center mb-16">
          <p className="texto-oro letra-titulo text-xs tracking-[0.3em] uppercase mb-3">§ 13</p>
          <h2 className="letra-titulo text-5xl text-[#2C2C2C] mb-4" style={{ fontWeight: 300 }}>Roadmap</h2>
          <div className="separador-oro w-48 mx-auto" />
        </div>
        <div className="grid md:grid-cols-4 gap-5">
          {[
            { fase: "Fase 1", titulo: "Nacimiento", color: "#C8A85D", ahora: true, items: ["Atlas de marca", "Identidad visual", "Biblioteca de activos", "Primeras meditaciones", "Spotify", "Instagram"] },
            { fase: "Fase 2", titulo: "Expansión", color: "#8BA7A1", ahora: false, items: ["YouTube", "Meditaciones largas", "Música", "Paisajes sonoros", "Videos visuales"] },
            { fase: "Fase 3", titulo: "App", color: "#5A4A6E", ahora: false, items: ["App Alma Luna", "Tu Cielo", "Semanas del embarazo", "Conexión diaria", "Biblioteca en app"] },
            { fase: "Fase 4", titulo: "Universo", color: "#CDAAA6", ahora: false, items: ["Correspondencia física", "Journal", "Oráculo", "Papelería", "Comunidad"] },
          ].map(f => (
            <div key={f.fase} className={`tarjeta p-6 ${f.ahora ? "border-[#C8A85D]/40" : ""}`}>
              <div className="flex items-center gap-2 mb-1">
                <p className="letra-titulo text-xs tracking-widest uppercase" style={{ color: f.color }}>{f.fase}</p>
                {f.ahora && <span className="texto-oro letra-titulo text-[9px] tracking-widest uppercase">· Ahora</span>}
              </div>
              <h3 className="letra-titulo text-2xl text-[#2C2C2C] mb-4" style={{ fontWeight: 300 }}>{f.titulo}</h3>
              <div className="h-px mb-4" style={{ background: `linear-gradient(90deg, ${f.color}, transparent)` }} />
              <ul className="space-y-1.5">
                {f.items.map(item => (
                  <li key={item} className="text-xs letra-texto text-[#2C2C2C]/60 flex gap-2">
                    <span style={{ color: f.color }} className="shrink-0">·</span>{item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      {/* ── FOOTER ── */}
      <footer className="textura-lino py-16 px-6 text-center">
        <div className="flex justify-center mb-6"><Luna size={48} /></div>
        <p className="letra-titulo text-2xl text-[#F2EDE6] mb-1" style={{ fontWeight: 300 }}>Alma Luna</p>
        <p className="letra-texto text-xs text-[#F2EDE6]/40 mb-6">Taller de Alma Luna · Atlas Maestro de Marca V1</p>
        <RamitaCeleste className="mx-auto" />
        <p className="letra-texto text-xs text-[#F2EDE6]/35 mt-6 italic">&ldquo;Nada entra a la Biblioteca sin pasar antes por el Taller.&rdquo;</p>
        <div className="mt-8">
          <Link href="/biblioteca" className="inline-block px-6 py-3 border border-[#C8A85D]/45 texto-oro letra-titulo text-xs tracking-widest uppercase hover:border-[#C8A85D] transition-colors">
            Ir a la Biblioteca →
          </Link>
        </div>
      </footer>

    </main>
  );
}
