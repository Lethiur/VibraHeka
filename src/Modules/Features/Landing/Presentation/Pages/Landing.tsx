import PrimaryButton from "@core/Presentation/Components/atoms/PrimaryButton/PrimaryButton";
import Reveal from "@core/Presentation/Components/molecules/Reveal/Reveal";
import SideImageBlock from "@core/Presentation/Components/organisms/SideImageBlock/SideImageBlock";
import BotanicalDivider from "@core/Presentation/Components/atoms/BotanicalDivider/BotanicalDivider";
import SectionHeader from "@core/Presentation/Components/atoms/SectionHeader/SectionHeader";
import TestimonialsSection from "@core/Presentation/Components/organisms/TestimonialsSection/TestimonialsSection";
import FaqSection from "@core/Presentation/Components/organisms/FaqSection/FaqSection";
import { Col, Container, Row } from "react-bootstrap";
import { CheckCircle2, Compass, Feather, HeartHandshake, ShieldCheck, Sparkles, Waves, Wind } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import { useTranslation } from "react-i18next";
import "./Landing.scss";

import fotoPag1 from "../../../../../Assets/Images/foto pag 1.jpg";
import mindBodyHarmony from "../../../../../Assets/Images/mind-body-harmony.jpg";
import communityCircle from "../../../../../Assets/Images/community-circle.jpg";
import fotoPag7 from "../../../../../Assets/Images/foto pag 7.jpg";
import carmenHeroSanctuary from "@/Assets/Images/carmen-hero-sanctuary.jpg";

export default function LandingPage() {
    const { t } = useTranslation();
    const navigate = useNavigate();
    const offerTarget = "/subscripcion/como-funciona";

    const bodySignals = [
        {
            icon: <Wind size={20} />,
            text: "Tensión constante en cuello y pecho",
        },
        {
            icon: <Waves size={20} />,
            text: "Pensamientos que no se detienen",
        },
        {
            icon: <Compass size={20} />,
            text: "Sensación de alerta permanente",
        },
        {
            icon: <Feather size={20} />,
            text: "Cansancio emocional que no se va",
        },
    ];

    const ecosystemPillars = [
        "Meditaciones guiadas",
        "Rituales de liberación",
        "Charlas conscientes",
        "Acompañamiento profesional",
    ];

    const offerBenefits = [
        "Encuentros semanales en directo (jueves a sábado)",
        "Biblioteca completa de grabaciones bajo demanda",
        "Grupo privado de WhatsApp con comunidad y equipo",
        "Sin permanencia: cancela en un clic desde tu perfil",
    ];

    const differenceKeys = [
        "Método claro",
        "Apoyo real",
        "Resultados que se sienten",
    ];

    return (
        <div className="landing-page">
            {/* ── Hero Santuario Luminoso ─────────────────────────────── */}
            <section className="landing position-relative d-flex align-items-center justify-content-center overflow-hidden text-center">
                <Container className="landing-inner text-center">
                    <span className="landing-hero-pill">14 días de prueba gratis · Sin permanencia</span>

                    <h1 className="main-headline">
                        Tu <strong>refugio online</strong> para volver a sentir paz, enfoque y energía en tu vida diaria
                    </h1>

                    <p className="hero-subtitle mx-auto">
                        Baja el ruido mental, recupera tu centro y avanza con sesiones en directo, grabaciones y una
                        comunidad cercana desde el primer día.
                    </p>

                    <div className="cta-wrapper">
                        <PrimaryButton
                            trackId="landing-hero"
                            label="Empezar 14 días gratis"
                            variant="secondary"
                            onClick={() => navigate(offerTarget)}
                        />
                        <Link to="/subscripcion" className="landing-hero-secondary-link">
                            Descubrir cómo trabajamos →
                        </Link>
                    </div>

                    <p className="landing-hero-trust">
                        <ShieldCheck size={15} aria-hidden="true" />
                        <span>Después 22€/mes · Cancela en 1 clic cuando quieras</span>
                    </p>

                    <div className="landing-hero-pillars" aria-label="Pilares de VibraHeka">
                        <span><Sparkles size={15} /> Meditaciones guiadas</span>
                        <span className="landing-hero-pillars__dot" aria-hidden="true">·</span>
                        <span><Wind size={15} /> Rituales conscientes</span>
                        <span className="landing-hero-pillars__dot" aria-hidden="true">·</span>
                        <span><HeartHandshake size={15} /> Comunidad cercana</span>
                    </div>
                </Container>
            </section>

            {/* ── Cuerpo Editorial ────────────────────────────────────── */}
            <section className="landing-body">
                <Container className="px-3 px-sm-4">
                    {/* ── Sección 1: Empatía y Señales del Cuerpo ────────── */}
                    <section className="landing-intro">
                        <Reveal>
                            <SectionHeader
                                eyebrow="Escucha tu cuerpo"
                                title="Cuando sostienes demasiado por dentro, tu cuerpo termina gritándolo"
                                subtitle="Lo que no expresas, se manifiesta"
                            />

                            <Row className="g-3 g-md-4 justify-content-center my-2">
                                {bodySignals.map((signal) => (
                                    <Col md={6} lg={5} key={signal.text}>
                                        <article className="symptom-card">
                                            <div className="symptom-card__icon">{signal.icon}</div>
                                            <p className="symptom-card__text">{signal.text}</p>
                                        </article>
                                    </Col>
                                ))}
                            </Row>

                            <Row className="justify-content-center mt-4 mt-md-5">
                                <Col md={12} lg={10}>
                                    <blockquote className="landing-intro__closing text-center">
                                        <span className="landing-intro__closing-ornament" aria-hidden="true">✦</span>
                                        <p className="landing-intro__motto mb-0">
                                            No es <strong>debilidad</strong>. Es una señal clara de que necesitas reconectar
                                            contigo.
                                        </p>
                                    </blockquote>
                                </Col>
                            </Row>
                        </Reveal>
                    </section>

                    <BotanicalDivider />

                    {/* ── Sección 2: ¿Qué encontrarás dentro? ───────────── */}
                    <Reveal delay={60}>
                        <SideImageBlock
                            image={fotoPag1}
                            imageAlt="Comunidad VibraHeka"
                            imageLeft={true}
                            contentVerticalAlign="center"
                        >
                            <div className="landing-copy">
                                <span className="landing-kicker">Ecosistema de bienestar</span>
                                <h2>¿Qué encontrarás dentro de VibraHeka?</h2>
                                <p className="section-subtitle">Un ecosistema de crecimiento emocional y energético</p>
                                <p>
                                    Al unirte a VibraHeka accederás a meditaciones guiadas, rituales de liberación,
                                    charlas conscientes, talleres prácticos y acompañamiento profesional en una misma
                                    ruta de crecimiento.
                                </p>
                                <div className="landing-pills">
                                    {ecosystemPillars.map((pillar) => (
                                        <span className="landing-pill" key={pillar}>{pillar}</span>
                                    ))}
                                </div>
                                <p className="section-emphasis mb-0">
                                    Una misma intención: liberar tensión y realinear cuerpo, mente y emoción
                                </p>
                            </div>
                        </SideImageBlock>
                    </Reveal>
                </Container>

                {/* ── Sección 3: Banda Refugio ───────────────────────────── */}
                <section className="landing-attention-band">
                    <Container className="px-3 px-sm-4">
                        <Reveal>
                            <Row className="landing-intro__refuge align-items-center my-0">
                                <Col lg={12} className="text-center">
                                    <span className="landing-kicker landing-kicker--center">Tu espacio seguro</span>
                                    <h2 className="landing-band-title">
                                        VibraHeka es el <strong>refugio</strong> donde transformamos tu energía en
                                        bienestar
                                    </h2>
                                </Col>
                                <Col lg={6}>
                                    <p className="landing-band-text">
                                        Aquí entiendes lo que te pasa y aprendes a gestionarlo con una comunidad
                                        presente y cercana. No vienes a improvisar: sigues una ruta simple y sostenible
                                        para recuperar <strong>equilibrio</strong>. En pocas semanas empiezas a notar
                                        cambios en cómo piensas, sientes y respondes al día a día.
                                    </p>
                                </Col>

                                <Col lg={6}>
                                    <blockquote className="landing-pullquote">
                                        Aquí encontrarás un espacio seguro y humano para soltar carga emocional y
                                        volver a sentir estabilidad.
                                    </blockquote>
                                </Col>
                                <Col lg={12}>
                                    <div className="landing-band-cta text-center">
                                        <PrimaryButton
                                            label="Probar 14 días gratis"
                                            trackId="landing-transformacion-energia-bienestar"
                                            variant="secondary"
                                            onClick={() => navigate(offerTarget)}
                                        />
                                    </div>
                                </Col>
                            </Row>
                        </Reveal>
                    </Container>
                </section>

                {/* ── Sección 4: Práctica y Comunidad ───────────────────── */}
                <Container className="px-3 px-sm-4">
                    <Reveal>
                        <SideImageBlock
                            image={mindBodyHarmony}
                            imageAlt="Armonía cuerpo y mente en práctica consciente"
                            imageLeft={true}
                            contentVerticalAlign="center"
                        >
                            <div className="landing-copy">
                                <span className="landing-kicker">Práctica constante</span>
                                <h2>El bienestar no ocurre por casualidad</h2>
                                <p className="section-subtitle">
                                    El cambio comienza cuando tienes el acompañamiento adecuado.
                                </p>
                                <p>
                                    Con práctica guiada y seguimiento constante, empiezas a notar resultados concretos:
                                    menos estrés, mejor descanso, mayor claridad mental y una reconexión real con tu
                                    energía vital.
                                </p>
                                <p className="section-emphasis mb-0">Cuando te ordenas por dentro, todo empieza a fluir.</p>
                            </div>
                        </SideImageBlock>
                    </Reveal>

                    <BotanicalDivider variant="subtle" />

                    <Reveal>
                        <SideImageBlock
                            image={communityCircle}
                            imageAlt="Círculo de comunidad y acompañamiento VibraHeka"
                            imageLeft={false}
                            contentVerticalAlign="center"
                        >
                            <div className="landing-copy">
                                <span className="landing-kicker">Acompañamiento semanal</span>
                                <h2>Tu camino empieza aquí</h2>
                                <p className="section-subtitle">Con un proceso claro, humano y sostenible</p>
                                <p>
                                    En VibraHeka te ofrecemos una comunidad de apoyo donde participarás en sesiones en
                                    vivo, meditaciones y talleres para integrar nuevos hábitos que se sostengan en el
                                    tiempo — sin caminar en solitario.
                                </p>
                                <div className="landing-copy__cta">
                                    <PrimaryButton
                                        label="Quiero empezar hoy"
                                        trackId="landing-empezar-hoy"
                                        variant="secondary"
                                        onClick={() => navigate(offerTarget)}
                                    />
                                </div>
                            </div>
                        </SideImageBlock>
                    </Reveal>

                    <BotanicalDivider />

                    <Reveal>
                        <SideImageBlock
                            image={carmenHeroSanctuary}
                            imageAlt={t("pages.landing.carmen_section.image_alt")}
                            imageLeft={true}
                            contentVerticalAlign="center"
                        >
                            <div className="landing-copy">
                                <span className="landing-kicker">{t("pages.landing.carmen_section.kicker")}</span>
                                <h2>{t("pages.landing.carmen_section.title")}</h2>
                                <p className="section-subtitle">
                                    {t("pages.landing.carmen_section.subtitle")}
                                </p>
                                <p>
                                    {t("pages.landing.carmen_section.description")}
                                </p>
                                <div className="landing-copy__cta">
                                    <PrimaryButton
                                        label={t("pages.landing.carmen_section.cta")}
                                        trackId="landing-carmen-martin"
                                        variant="secondary"
                                        onClick={() => navigate("/carmen-martin")}
                                    />
                                </div>
                            </div>
                        </SideImageBlock>
                    </Reveal>
                </Container>

                {/* ── Testimonios Reales ─────────────────────────────────── */}
                <TestimonialsSection />

                {/* ── Oferta y Precio Visible ────────────────────────────── */}
                <section className="landing-offer-section">
                    <Container className="px-3 px-sm-4">
                        <Reveal>
                            <div className="landing-offer-card">
                                <div className="landing-offer-card__header">
                                    <span className="landing-kicker">Membresía VibraHeka</span>
                                    <h2>Empieza hoy con 14 días totalmente gratis</h2>
                                    <p className="landing-offer-card__price">
                                        <strong>22€</strong>
                                        <span>/mes tras los 14 días de prueba · Sin permanencia</span>
                                    </p>
                                </div>

                                <ul className="landing-offer-card__list">
                                    {offerBenefits.map((benefit) => (
                                        <li key={benefit}>
                                            <CheckCircle2 size={18} aria-hidden="true" />
                                            <span>{benefit}</span>
                                        </li>
                                    ))}
                                </ul>

                                <div className="landing-offer-card__cta">
                                    <PrimaryButton
                                        label="Empezar mis 14 días gratis"
                                        trackId="landing-pricing-card"
                                        variant="primary"
                                        fullWidth
                                        onClick={() => navigate(offerTarget)}
                                    />
                                    <p className="landing-offer-card__guarantee">
                                        <ShieldCheck size={15} aria-hidden="true" /> Pago seguro con Stripe · Cancela en 1 clic
                                    </p>
                                </div>
                            </div>
                        </Reveal>
                    </Container>
                </section>

                {/* ── Banda Diferenciadora ───────────────────────────────── */}
                <section className="landing-difference-band">
                    <Container className="px-3 px-sm-4">
                        <Reveal>
                            <div className="landing-difference text-center">
                                <SectionHeader
                                    eyebrow="Sistema integral"
                                    title="¿Qué hace diferente a VibraHeka?"
                                    subtitle="No son actividades sueltas: es un sistema integral de bienestar"
                                    tone="light"
                                />
                                <p className="landing-difference__lead mx-auto">
                                    Integramos meditación, ritual, formación y acompañamiento en una sola ruta para que
                                    tu cambio sea profundo y sostenible.
                                </p>
                                <div className="landing-difference__keys">
                                    {differenceKeys.map((key) => (
                                        <div className="landing-difference__key" key={key}>
                                            <Sparkles size={16} />
                                            <span>{key}</span>
                                        </div>
                                    ))}
                                </div>
                                <div className="landing-difference__cta mt-4 d-flex justify-content-center">
                                    <PrimaryButton
                                        label="Quiero vivir la experiencia"
                                        variant="secondary"
                                        onClick={() => navigate(offerTarget)}
                                    />
                                </div>
                            </div>
                        </Reveal>
                    </Container>
                </section>

                {/* ── Preguntas Frecuentes ───────────────────────────────── */}
                <FaqSection />

                {/* ── Cierre Sereno ──────────────────────────────────────── */}
                <Container className="px-3 px-sm-4">
                    <Reveal>
                        <SideImageBlock
                            image={fotoPag7}
                            imageAlt="Calma y lectura frente al mar"
                            imageLeft={false}
                            contentVerticalAlign="center"
                        >
                            <div className="landing-copy">
                                <span className="landing-kicker">Tu momento es ahora</span>
                                <h2>Tu siguiente versión empieza con una decisión</h2>
                                <p className="section-subtitle">
                                    Respira, suelta y vuelve a ti con una comunidad que te sostiene
                                </p>
                                <p>
                                    Prueba VibraHeka durante 14 días gratis, participa en los directos y siente la
                                    diferencia en tu propia piel.
                                </p>
                                <div className="landing-copy__cta">
                                    <PrimaryButton
                                        label="Empezar 14 días gratis"
                                        variant="secondary"
                                        onClick={() => navigate(offerTarget)}
                                    />
                                </div>
                            </div>
                        </SideImageBlock>
                    </Reveal>
                </Container>
            </section>

            {/* ── Barra Sticky Móvil ──────────────────────────────────── */}
            <div className="landing-mobile-sticky-cta">
                <div className="landing-mobile-sticky-cta__info">
                    <strong>14 días gratis</strong>
                    <span>Luego 22€/mes · Sin permanencia</span>
                </div>
                <PrimaryButton
                    label="Probar gratis"
                    variant="primary"
                    onClick={() => navigate(offerTarget)}
                />
            </div>
        </div>
    );
}
