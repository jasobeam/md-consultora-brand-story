import { useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  Facebook,
  Mail,
  MapPin,
  Menu,
  MessageCircle,
  Phone,
  X,
  Linkedin,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import logo from "@/assets/md-consultora-logo.asset.json";
import heroImage from "@/assets/md-home-hero.asset.json";
import importImage from "@/assets/md-service-import.asset.json";
import regulatoryImage from "@/assets/md-service-regulatory.asset.json";
import cosmeticsImage from "@/assets/md-service-cosmetics.asset.json";
import medicalImage from "@/assets/md-service-medical.asset.json";
import providerNewsImage from "@/assets/md-news-provider.asset.json";
import tupaNewsImage from "@/assets/md-news-tupa.asset.json";
import cosmeticsNewsImage from "@/assets/md-news-cosmetics.asset.json";

const whatsappLink =
  "https://wa.me/51930259224?text=Hola%20MD%20Consultora%2C%20quisiera%20asesor%C3%ADa%20para%20mi%20proyecto.";

const navigation = [
  { label: "Inicio", href: "#inicio" },
  { label: "Nosotros", href: "#nosotros" },
  { label: "¿Qué necesitas?", href: "#soluciones" },
  { label: "Resultados", href: "#resultados" },
  { label: "Noticias", href: "#noticias" },
];

const services = [
  {
    title: "Crea tu empresa importadora",
    description:
      "Te guiamos en la constitución de tu droguería y en los pasos para operar en Perú.",
    image: importImage.url,
    imageAlt: "Consultores revisan documentos de importación en una oficina",
    href: "https://mdconsultora.pe/drogueria/",
    category: "Tu negocio",
  },
  {
    title: "Registros y notificaciones sanitarias",
    description:
      "Gestionamos las autorizaciones sanitarias para facilitar la comercialización de tus productos.",
    image: regulatoryImage.url,
    imageAlt: "Química farmacéutica conversa con un cliente sobre un expediente sanitario",
    href: "https://mdconsultora.pe/registros/",
    category: "Gestión sanitaria",
  },
  {
    title: "Importa productos cosméticos",
    description:
      "Acompañamos el ingreso de cosméticos, perfumes y productos de cuidado personal.",
    image: cosmeticsImage.url,
    imageAlt: "Especialistas revisan productos cosméticos y de cuidado personal",
    href: "https://mdconsultora.pe/primebeauty/",
    category: "Prime Beauty",
  },
  {
    title: "Representación de dispositivos médicos",
    description:
      "Te brindamos soporte regulatorio para ingresar dispositivos médicos al mercado peruano.",
    image: medicalImage.url,
    imageAlt: "Profesionales evalúan un dispositivo médico y su documentación",
    href: "https://mdconsultora.pe/primemedical/",
    category: "Prime Medical",
  },
];

const articles = [
  {
    date: "26 AGO 2026",
    dateTime: "2026-08-26",
    category: "Actualidad",
    title: "¿Proveedor o fabricante? Una diferencia clave",
    excerpt:
      "Antes de importar dispositivos médicos, identificar correctamente a tu proveedor puede cambiar el rumbo del proyecto.",
    image: providerNewsImage.url,
    imageAlt: "Dos profesionales comparan productos cosméticos en una tienda",
    href: "https://mdconsultora.pe/proveedor-o-fabricante-una-diferencia-clave-antes-de-importar/",
  },
  {
    date: "23 JUL 2026",
    dateTime: "2026-07-23",
    category: "DIGEMID",
    title: "Se aprueba nuevo TUPA: atención, sector salud",
    excerpt:
      "Conoce qué cambia en procedimientos, requisitos y canales de atención para los trámites del sector.",
    image: tupaNewsImage.url,
    imageAlt: "Equipo profesional revisa documentación y productos del sector salud",
    href: "https://mdconsultora.pe/minsa-aprueba-nuevo-tupa-atencion-sector-salud/",
  },
  {
    date: "04 JUL 2026",
    dateTime: "2026-07-04",
    category: "Importaciones",
    title: "Importar perfumes y cosméticos: lo que debes saber",
    excerpt:
      "Revisa los puntos esenciales antes de comprar cosméticos o perfumes para venderlos en Perú.",
    image: cosmeticsNewsImage.url,
    imageAlt: "Emprendedores organizan perfumes y productos cosméticos para importar",
    href: "https://mdconsultora.pe/importar-perfumes-y-cosmeticos-lo-que-debes-saber/",
  },
];

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      {
        title: "MD Consultora | Registros sanitarios y acceso al mercado peruano",
      },
      {
        name: "description",
        content:
          "Asesoría regulatoria, registros sanitarios e importación de productos de salud, belleza y cuidado personal en Perú. Acompañamos tu proyecto desde 2014.",
      },
      {
        property: "og:title",
        content: "MD Consultora | Registros sanitarios y acceso al mercado peruano",
      },
      {
        property: "og:description",
        content:
          "Asesoría regulatoria, registros sanitarios e importación para los sectores salud, belleza y cuidado personal en Perú.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <main id="inicio" className="site-page">
      <div className="topline">
        <div className="site-container topline-content">
          <a className="topline-item" href="tel:+51930259224">
            <Phone aria-hidden="true" />
            <span>+51 930 259 224</span>
          </a>
          <a className="topline-item topline-email" href="mailto:atencion@mdconsultora.pe">
            <Mail aria-hidden="true" />
            <span>atencion@mdconsultora.pe</span>
          </a>
          <span className="topline-item topline-address">
            <MapPin aria-hidden="true" />
            <span>Jr. Almirante Guisse Nro. 1731, Lince</span>
          </span>
        </div>
      </div>

      <header className="site-header">
        <div className="site-container nav-content">
          <a className="brand-link" href="#inicio" aria-label="MD Consultora, inicio">
            <img src={logo.url} alt="MD Consultora — Registros y autorizaciones sanitarias" />
          </a>

          <nav
            className={`main-navigation${menuOpen ? " is-open" : ""}`}
            aria-label="Navegación principal"
          >
            {navigation.map((item) => (
              <a key={item.href} href={item.href} onClick={() => setMenuOpen(false)}>
                {item.label}
              </a>
            ))}
          </nav>

          <Button asChild className="nav-contact">
            <a href="#contacto">
              Contáctenos <ArrowUpRight aria-hidden="true" />
            </a>
          </Button>

          <Button
            className="menu-toggle"
            variant="ghost"
            size="icon"
            aria-label={menuOpen ? "Cerrar menú" : "Abrir menú"}
            aria-expanded={menuOpen}
            aria-controls="mobile-navigation"
            onClick={() => setMenuOpen((open) => !open)}
          >
            {menuOpen ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
          </Button>
        </div>
        {menuOpen && (
          <nav id="mobile-navigation" className="mobile-navigation" aria-label="Navegación móvil">
            {navigation.map((item) => (
              <a key={item.href} href={item.href} onClick={() => setMenuOpen(false)}>
                {item.label}
              </a>
            ))}
            <a href="#contacto" onClick={() => setMenuOpen(false)}>
              Contáctenos <ArrowUpRight aria-hidden="true" />
            </a>
          </nav>
        )}
      </header>

      <section className="home-hero" aria-labelledby="hero-title">
        <img
          className="hero-media"
          src={heroImage.url}
          alt="Consultora farmacéutica y empresario revisan documentos para ingresar productos al Perú"
          fetchPriority="high"
        />
        <div className="site-container hero-content">
          <p className="hero-kicker">Tu aliado regulatorio en Perú</p>
          <h1 id="hero-title">
            Logramos el <span>ingreso seguro</span> de tus productos al mercado peruano.
          </h1>
          <p className="hero-description">
            Asesoría especializada para empresas de salud, belleza y cuidado personal, desde el
            primer trámite hasta la comercialización.
          </p>
          <div className="hero-actions">
            <Button asChild size="lg" className="hero-primary-action">
              <a href={whatsappLink} target="_blank" rel="noreferrer">
                Hablemos de tu proyecto <ArrowRight aria-hidden="true" />
              </a>
            </Button>
            <Button asChild variant="outline" size="lg" className="hero-secondary-action">
              <a href="#soluciones">Explorar soluciones</a>
            </Button>
          </div>
          <p className="hero-caption">Registros sanitarios · Importación · Representación regulatoria</p>
        </div>
        <a className="hero-scroll" href="#soluciones" aria-label="Ver soluciones">
          <span>Descubre nuestras soluciones</span>
          <ArrowRight aria-hidden="true" />
        </a>
      </section>

      <section className="results-band" id="resultados" aria-label="Experiencia y especialidades">
        <div className="site-container results-grid">
          <div className="result-item">
            <span className="result-figure">2014</span>
            <span className="result-label">Acompañando proyectos desde</span>
          </div>
          <div className="result-item">
            <span className="result-figure">Perú</span>
            <span className="result-label">Conocimiento del mercado local</span>
          </div>
          <div className="result-item result-sectors">
            <span className="result-figure">3 sectores</span>
            <span className="result-label">Salud · belleza · cuidado personal</span>
          </div>
        </div>
      </section>

      <section className="section-block solutions-section" id="soluciones" aria-labelledby="solutions-title">
        <div className="site-container">
          <div className="section-heading-row">
            <div>
              <p className="section-kicker">¿Qué necesitas?</p>
              <h2 id="solutions-title">Soluciones para llevar tu proyecto más lejos</h2>
            </div>
            <p className="section-intro">
              Estrategias y gestiones regulatorias diseñadas para concretar tu importación y
              comercialización en Perú.
            </p>
          </div>

          <div className="service-grid">
            {services.map((service) => (
              <article className="service-card" key={service.title}>
                <a
                  className="service-image-link"
                  href={service.href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={`Conoce más sobre ${service.title}`}
                >
                  <img src={service.image} alt={service.imageAlt} loading="lazy" />
                  <span className="service-category">{service.category}</span>
                </a>
                <div className="service-card-copy">
                  <h3>{service.title}</h3>
                  <p>{service.description}</p>
                  <Button asChild variant="link" className="service-link">
                    <a href={service.href} target="_blank" rel="noreferrer">
                      Ver más <ArrowUpRight aria-hidden="true" />
                    </a>
                  </Button>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="about-section" id="nosotros" aria-labelledby="about-title">
        <div className="site-container about-layout">
          <div className="about-main">
            <p className="section-kicker">Nosotros</p>
            <h2 id="about-title">Tu proyecto en Perú, con respaldo especializado.</h2>
            <p>
              MD Consultora es una empresa peruana que brinda soporte integral a compañías
              nacionales y extranjeras de los rubros salud, belleza y cuidado personal.
            </p>
            <p>
              Desde 2014 gestionamos licencias, autorizaciones, registros y notificaciones
              sanitarias para facilitar la importación, distribución y comercialización de tus
              productos en el mercado peruano.
            </p>
            <ul className="about-points">
              <li>
                <Check aria-hidden="true" /> Profesionales especializados en el sector
              </li>
              <li>
                <Check aria-hidden="true" /> Estrategias adaptadas a cada negocio
              </li>
              <li>
                <Check aria-hidden="true" /> Support PRIME BEAUTY y Support PRIME MEDICAL
              </li>
            </ul>
            <Button asChild variant="outline" className="about-button">
              <a href="https://mdconsultora.pe/nosotros/" target="_blank" rel="noreferrer">
                Conoce MD Consultora <ArrowUpRight aria-hidden="true" />
              </a>
            </Button>
          </div>

          <div className="vision-panel">
            <span className="vision-mark" aria-hidden="true">MD</span>
            <p className="section-kicker">Nuestra visión</p>
            <h3>Ser referentes en asesoría y consultoría para compañías del sector salud y belleza.</h3>
            <p>
              Trabajamos para que empresas nacionales y extranjeras desarrollen sus proyectos con
              confianza en el Perú.
            </p>
          </div>
        </div>
      </section>

      <section className="project-cta" aria-labelledby="cta-title">
        <div className="site-container project-cta-content">
          <div>
            <p className="cta-kicker">Hablemos de tu próximo paso</p>
            <h2 id="cta-title">¿Tienes una consulta? Estamos para ayudarte.</h2>
          </div>
          <Button asChild size="lg" className="cta-button">
            <a href={whatsappLink} target="_blank" rel="noreferrer">
              Escríbenos por WhatsApp <ArrowRight aria-hidden="true" />
            </a>
          </Button>
        </div>
      </section>

      <section className="section-block news-section" id="noticias" aria-labelledby="news-title">
        <div className="site-container">
          <div className="section-heading-row news-heading-row">
            <div>
              <p className="section-kicker">Ideas y actualidad</p>
              <h2 id="news-title">Noticias para tomar mejores decisiones</h2>
            </div>
            <Button asChild variant="outline" className="news-all-button">
              <a href="https://mdconsultora.pe/noticias/" target="_blank" rel="noreferrer">
                Ver todas las noticias <ArrowUpRight aria-hidden="true" />
              </a>
            </Button>
          </div>

          <div className="news-grid">
            {articles.map((article) => (
              <article className="news-card" key={article.title}>
                <a
                  className="news-image-link"
                  href={article.href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={`Leer: ${article.title}`}
                >
                  <img src={article.image} alt={article.imageAlt} loading="lazy" />
                </a>
                <div className="news-card-copy">
                  <div className="news-meta">
                    <time dateTime={article.dateTime}>{article.date}</time>
                    <span>{article.category}</span>
                  </div>
                  <h3>
                    <a href={article.href} target="_blank" rel="noreferrer">
                      {article.title}
                    </a>
                  </h3>
                  <p>{article.excerpt}</p>
                  <Button asChild variant="link" className="news-read-link">
                    <a href={article.href} target="_blank" rel="noreferrer">
                      Leer artículo <ArrowRight aria-hidden="true" />
                    </a>
                  </Button>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="contact-section" id="contacto" aria-labelledby="contact-title">
        <div className="site-container contact-layout">
          <div className="contact-copy">
            <p className="section-kicker">Contáctenos</p>
            <h2 id="contact-title">Cuéntanos qué quieres traer al mercado peruano.</h2>
            <p>
              Te brindaremos información y una respuesta oportuna, de manera personalizada.
            </p>
            <Button asChild size="lg" className="contact-whatsapp">
              <a href={whatsappLink} target="_blank" rel="noreferrer">
                <MessageCircle aria-hidden="true" /> Iniciar conversación
              </a>
            </Button>
          </div>
          <div className="contact-details">
            <a href="tel:+51930259224">
              <span className="contact-icon"><Phone aria-hidden="true" /></span>
              <span><small>Llámanos</small>+51 930 259 224</span>
            </a>
            <a href="tel:+51954747249">
              <span className="contact-icon"><Phone aria-hidden="true" /></span>
              <span><small>También puedes llamarnos</small>+51 954 747 249</span>
            </a>
            <a href="mailto:atencion@mdconsultora.pe">
              <span className="contact-icon"><Mail aria-hidden="true" /></span>
              <span><small>Escríbenos</small>atencion@mdconsultora.pe</span>
            </a>
            <div className="contact-address">
              <span className="contact-icon"><MapPin aria-hidden="true" /></span>
              <span><small>Visítanos</small>Jr. Almirante Guisse Nro. 1731, Dpto. D, Lince</span>
            </div>
          </div>
        </div>
      </section>

      <footer className="site-footer">
        <div className="site-container footer-main">
          <div className="footer-brand-block">
            <a className="footer-logo" href="#inicio" aria-label="MD Consultora, inicio">
              <img src={logo.url} alt="MD Consultora" loading="lazy" />
            </a>
            <p>
              Soporte integral para que tus proyectos de salud, belleza y cuidado personal lleguen
              al mercado peruano.
            </p>
          </div>
          <div className="footer-link-group">
            <h2>Enlaces</h2>
            <a href="#nosotros">Nosotros</a>
            <a href="#soluciones">¿Qué necesitas?</a>
            <a href="#resultados">Resultados</a>
            <a href="#noticias">Noticias</a>
          </div>
          <div className="footer-link-group">
            <h2>Contacto</h2>
            <a href="tel:+51930259224">+51 930 259 224</a>
            <a href="mailto:atencion@mdconsultora.pe">atencion@mdconsultora.pe</a>
            <a href="https://mdconsultora.pe/libro-de-reclamaciones/" target="_blank" rel="noreferrer">
              Libro de reclamaciones
            </a>
          </div>
          <div className="footer-social-group">
            <h2>Redes sociales</h2>
            <a href="https://www.facebook.com/MedinaGroupPeru/" target="_blank" rel="noreferrer">
              <Facebook aria-hidden="true" /> Facebook <ArrowUpRight aria-hidden="true" />
            </a>
            <a
              href="https://www.linkedin.com/company/md-consultora---sector-farmac%C3%A9utico-per%C3%BA/"
              target="_blank"
              rel="noreferrer"
            >
              <Linkedin aria-hidden="true" /> LinkedIn <ArrowUpRight aria-hidden="true" />
            </a>
          </div>
        </div>
        <div className="site-container footer-bottom">
          <span>© MD Consultora 2016–2026. Todos los derechos reservados.</span>
          <a href="#inicio">Volver arriba <ArrowUpRight aria-hidden="true" /></a>
        </div>
      </footer>

      <Button asChild size="icon" className="whatsapp-float" aria-label="Escríbenos por WhatsApp">
        <a href={whatsappLink} target="_blank" rel="noreferrer" aria-label="Escríbenos por WhatsApp">
          <MessageCircle aria-hidden="true" />
        </a>
      </Button>
    </main>
  );
}
