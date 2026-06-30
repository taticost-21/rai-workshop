import Link from "next/link";
import { Luna } from "@/components/alma/Luna";
import { Estrella8, EstrellaMini } from "@/components/alma/Estrella";
import { RamitaCeleste, RamitaLuna } from "@/components/alma/Ramita";

const secciones = [
  {
    codigo: "01",
    titulo: "Fondos",
    descripcion: "Sistema oficial de fondos en lino y terciopelo",
    activos: [
      { nombre: "AL_Fondo_V1_A4", formato: "PNG · 2480 × 3508px", estado: "pendiente" },
      { nombre: "AL_Fondo_V1_IG_Post", formato: "PNG · 1080 × 1080px", estado: "pendiente" },
      { nombre: "AL_Fondo_V1_IG_Historia", formato: "PNG · 1080 × 1920px", estado: "pendiente" },
      { nombre: "AL_Fondo_V1_IG_Carrusel", formato: "PNG · 1080 × 1350px", estado: "pendiente" },
      { nombre: "AL_Fondo_V1_Reel", formato: "PNG · 1080 × 1920px", estado: "pendiente" },
      { nombre: "AL_Fondo_V1_Spotify", formato: "PNG · 3000 × 3000px", estado: "pendiente" },
      { nombre: "AL_Fondo_V1_YouTube_Portada", formato: "PNG · 2560 × 1440px", estado: "pendiente" },
      { nombre: "AL_Fondo_V1_Pinterest_Vertical", formato: "PNG · 1000 × 1500px", estado: "pendiente" },
      { nombre: "AL_Fondo_V1_Wallpaper_Movil", formato: "PNG · 1170 × 2532px", estado: "pendiente" },
    ],
    color: "#8BA7A1",
  },
  {
    codigo: "02",
    titulo: "Lunas",
    descripcion: "Luna creciente oficial · Hilo dorado · Sin rostro",
    activos: [
      { nombre: "AL_Luna_Oficial_V1", formato: "PNG transparente · SVG", estado: "taller" },
      { nombre: "AL_Luna_Pequena_V1", formato: "PNG transparente · SVG", estado: "taller" },
      { nombre: "AL_Luna_Favicon_V1", formato: "ICO · 32×32 · 64×64", estado: "pendiente" },
    ],
    color: "#C8A85D",
  },
  {
    codigo: "03",
    titulo: "Estrellas",
    descripcion: "Estrella de 8 puntas · Puntos dorados · Constelaciones",
    activos: [
      { nombre: "AL_Estrella_8P_V1", formato: "PNG transparente · SVG", estado: "taller" },
      { nombre: "AL_Estrella_Mini_V1", formato: "PNG transparente · SVG", estado: "taller" },
      { nombre: "AL_Puntos_Dorados_V1", formato: "PNG transparente · SVG", estado: "taller" },
      { nombre: "AL_Constelacion_V1", formato: "PNG transparente · SVG", estado: "pendiente" },
    ],
    color: "#E2C47A",
  },
  {
    codigo: "04",
    titulo: "Ramitas",
    descripcion: "Ramita Celeste · Ramita Luna · Elementos ornamentales",
    activos: [
      { nombre: "AL_Ramita_Celeste_01", formato: "PNG transparente · SVG", estado: "taller" },
      { nombre: "AL_Ramita_Celeste_02", formato: "PNG transparente · SVG", estado: "pendiente" },
      { nombre: "AL_Ramita_Luna_V1", formato: "PNG transparente · SVG", estado: "taller" },
    ],
    color: "#8BA7A1",
  },
  {
    codigo: "05",
    titulo: "Texturas",
    descripcion: "Lino · Terciopelo · Papel algodón · Pared artesanal",
    activos: [
      { nombre: "AL_Textura_Lino_Salvia", formato: "PNG · tile 300×300px", estado: "pendiente" },
      { nombre: "AL_Textura_Lino_Marfil", formato: "PNG · tile 300×300px", estado: "pendiente" },
      { nombre: "AL_Textura_Terciopelo_Noche", formato: "PNG · tile 300×300px", estado: "pendiente" },
      { nombre: "AL_Textura_Terciopelo_Purpura", formato: "PNG · tile 300×300px", estado: "pendiente" },
      { nombre: "AL_Textura_PapelAlgodon", formato: "PNG · tile 300×300px", estado: "pendiente" },
    ],
    color: "#DCCDB7",
  },
  {
    codigo: "06",
    titulo: "Tipografías",
    descripcion: "Cormorant Garamond + Lora · Guía de uso oficial",
    activos: [
      { nombre: "AL_Guia_Tipografica_V1", formato: "PDF · A4", estado: "pendiente" },
      { nombre: "AL_EscalaTipografica_V1", formato: "PNG · referencia visual", estado: "pendiente" },
    ],
    color: "#2C2C2C",
  },
  {
    codigo: "07",
    titulo: "Mockups",
    descripcion: "Instagram · Spotify · App · YouTube",
    activos: [
      { nombre: "AL_Mockup_IG_Feed_V1", formato: "PNG · 3000px", estado: "pendiente" },
      { nombre: "AL_Mockup_Spotify_V1", formato: "PNG · 3000px", estado: "pendiente" },
      { nombre: "AL_Mockup_App_Pantalla_V1", formato: "PNG · iPhone frame", estado: "pendiente" },
      { nombre: "AL_Mockup_YouTube_V1", formato: "PNG · 3000px", estado: "pendiente" },
    ],
    color: "#5A4A6E",
  },
  {
    codigo: "08",
    titulo: "El Viaje",
    descripcion: "8 íconos simbólicos de las etapas del embarazo",
    activos: [
      { nombre: "AL_Viaje_01_Semilla", formato: "PNG transparente · SVG", estado: "pendiente" },
      { nombre: "AL_Viaje_02_Brote", formato: "PNG transparente · SVG", estado: "pendiente" },
      { nombre: "AL_Viaje_03_PrimerHoja", formato: "PNG transparente · SVG", estado: "pendiente" },
      { nombre: "AL_Viaje_04_Flor", formato: "PNG transparente · SVG", estado: "pendiente" },
      { nombre: "AL_Viaje_05_Luna", formato: "PNG transparente · SVG", estado: "pendiente" },
      { nombre: "AL_Viaje_06_Constelacion", formato: "PNG transparente · SVG", estado: "pendiente" },
      { nombre: "AL_Viaje_07_Mundo", formato: "PNG transparente · SVG", estado: "pendiente" },
      { nombre: "AL_Viaje_08_Nacimiento", formato: "PNG transparente · SVG", estado: "pendiente" },
    ],
    color: "#C8A85D",
  },
];

function EstadoBadge({ estado }: { estado: string }) {
  if (estado === "taller") return (
    <span className="letra-titulo text-[10px] tracking-widest uppercase px-2 py-0.5 border border-[#C8A85D]/40 text-[#C8A85D]">
      En Taller
    </span>
  );
  return (
    <span className="letra-titulo text-[10px] tracking-widest uppercase px-2 py-0.5 border border-[#2C2C2C]/20 text-[#2C2C2C]/40">
      Pendiente
    </span>
  );
}

export default function BibliotecaPage() {
  const enTaller = secciones.flatMap(s => s.activos).filter(a => a.estado === "taller").length;
  const pendientes = secciones.flatMap(s => s.activos).filter(a => a.estado === "pendiente").length;
  const total = enTaller + pendientes;

  return (
    <main className="min-h-screen textura-lino-marfil">

      {/* NAV */}
      <nav className="fixed top-0 left-0 right-0 z-50 border-b border-[#C8A85D]/20 bg-[#F2EDE6]/90 backdrop-blur-sm">
        <div className="max-w-6xl mx-auto px-6 py-3 flex items-center justify-between">
          <Link href="/" className="letra-titulo text-xl text-[#2C2C2C] tracking-widest uppercase" style={{ letterSpacing: "0.2em" }}>
            ← Alma Luna
          </Link>
          <span className="letra-titulo text-xs tracking-widest uppercase text-[#2C2C2C]/50">Biblioteca Oficial de Activos</span>
        </div>
      </nav>

      {/* PORTADA BIBLIOTECA */}
      <section className="textura-lino pt-32 pb-20 px-6 text-center relative overflow-hidden">
        <div className="absolute top-20 left-12 opacity-20"><EstrellaMini /></div>
        <div className="absolute top-32 right-20 opacity-25"><EstrellaMini /></div>
        <div className="absolute bottom-12 left-32 opacity-20"><EstrellaMini /></div>

        <div className="max-w-2xl mx-auto">
          <p className="texto-oro letra-titulo text-xs tracking-[0.35em] uppercase mb-6">Alma Luna · Taller</p>
          <h1 className="letra-titulo text-6xl text-[#F2EDE6] mb-4" style={{ fontWeight: 300 }}>
            Biblioteca
          </h1>
          <p className="letra-titulo text-2xl text-[#F2EDE6]/60 italic mb-8" style={{ fontWeight: 300 }}>
            Oficial de Activos
          </p>
          <RamitaLuna className="mx-auto mb-8" />
          <p className="letra-texto text-[#F2EDE6]/65 text-sm leading-relaxed italic">
            &ldquo;Nada entra a la Biblioteca sin pasar antes por el Taller. Nada se crea dos veces.&rdquo;
          </p>
        </div>
      </section>

      {/* RESUMEN */}
      <section className="py-12 px-6 max-w-5xl mx-auto">
        <div className="grid grid-cols-3 gap-4">
          <div className="tarjeta p-6 text-center">
            <p className="letra-titulo text-5xl text-[#2C2C2C] mb-1" style={{ fontWeight: 300 }}>{total}</p>
            <p className="letra-texto text-xs text-[#2C2C2C]/50 uppercase tracking-widest">Activos totales</p>
          </div>
          <div className="tarjeta p-6 text-center border-[#C8A85D]/30">
            <p className="letra-titulo text-5xl text-[#C8A85D] mb-1" style={{ fontWeight: 300 }}>{enTaller}</p>
            <p className="letra-texto text-xs text-[#2C2C2C]/50 uppercase tracking-widest">En Taller · SVG</p>
          </div>
          <div className="tarjeta p-6 text-center">
            <p className="letra-titulo text-5xl text-[#2C2C2C]/30 mb-1" style={{ fontWeight: 300 }}>{pendientes}</p>
            <p className="letra-texto text-xs text-[#2C2C2C]/50 uppercase tracking-widest">Pendientes</p>
          </div>
        </div>

        {/* Reglas */}
        <div className="mt-6 p-6 border border-[#C8A85D]/25" style={{ borderRadius: "2px" }}>
          <p className="texto-oro letra-titulo text-xs tracking-widest uppercase mb-4">Reglas de la Biblioteca</p>
          <div className="grid md:grid-cols-3 gap-4">
            {[
              "Nada entra sin pasar antes por el Taller.",
              "Nada se crea dos veces. Si existe aprobado, se reutiliza.",
              "Solo entran activos finales. Los descartes van a 09_Taller.",
            ].map((r, i) => (
              <div key={i} className="flex gap-3 text-sm letra-texto text-[#2C2C2C]/70">
                <EstrellaMini className="shrink-0 mt-0.5" />
                {r}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECCIONES */}
      <div className="max-w-5xl mx-auto px-6 pb-24 space-y-8">
        {secciones.map(sec => (
          <div key={sec.codigo} className="tarjeta">
            {/* Header sección */}
            <div className="flex items-center justify-between p-6 border-b border-[#C8A85D]/15">
              <div className="flex items-center gap-4">
                <span className="letra-titulo text-xs tracking-widest uppercase" style={{ color: sec.color }}>
                  {sec.codigo}
                </span>
                <div>
                  <h2 className="letra-titulo text-2xl text-[#2C2C2C]" style={{ fontWeight: 300 }}>{sec.titulo}</h2>
                  <p className="letra-texto text-xs text-[#2C2C2C]/50">{sec.descripcion}</p>
                </div>
              </div>
              <div className="flex items-center gap-2">
                {sec.titulo === "Lunas" && <Luna size={32} />}
                {sec.titulo === "Estrellas" && <Estrella8 size={24} />}
                {sec.titulo === "Ramitas" && <RamitaCeleste />}
              </div>
            </div>

            {/* Lista de activos */}
            <div className="divide-y divide-[#C8A85D]/10">
              {sec.activos.map(activo => (
                <div key={activo.nombre} className="flex items-center justify-between px-6 py-3 group hover:bg-[#C8A85D]/5 transition-colors">
                  <div className="flex items-center gap-3">
                    <span className="w-1.5 h-1.5 rounded-full shrink-0" style={{ backgroundColor: sec.color, opacity: activo.estado === "taller" ? 1 : 0.3 }} />
                    <div>
                      <p className="letra-titulo text-sm text-[#2C2C2C]" style={{ fontFamily: "monospace", fontWeight: 400, letterSpacing: "0.02em" }}>
                        {activo.nombre}
                      </p>
                      <p className="letra-texto text-xs text-[#2C2C2C]/45">{activo.formato}</p>
                    </div>
                  </div>
                  <EstadoBadge estado={activo.estado} />
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>

      {/* Footer */}
      <footer className="textura-noche py-16 px-6 text-center">
        <div className="flex justify-center mb-6">
          <Luna size={40} />
        </div>
        <p className="letra-titulo text-xl text-[#F2EDE6]/70 mb-2" style={{ fontWeight: 300 }}>Taller de Alma Luna</p>
        <p className="letra-texto text-xs text-[#F2EDE6]/35 mb-8">Biblioteca Oficial V1 · 2024</p>
        <Link href="/" className="inline-block px-6 py-3 border border-[#C8A85D]/40 texto-oro letra-titulo text-xs tracking-widest uppercase hover:border-[#C8A85D] transition-colors">
          ← Volver al Atlas
        </Link>
      </footer>
    </main>
  );
}
