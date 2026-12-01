import PrimaryButton from "@core/Presentation/Components/atoms/PrimaryButton/PrimaryButton";
import Reveal from "@core/Presentation/Components/molecules/Reveal/Reveal";
import SideImageBlock from "@core/Presentation/Components/organisms/SideImageBlock/SideImageBlock";
import BotanicalDivider from "@core/Presentation/Components/atoms/BotanicalDivider/BotanicalDivider";
import SectionHeader from "@core/Presentation/Components/atoms/SectionHeader/SectionHeader";
import Logo from "@core/Presentation/Components/atoms/Logo/Logo";
import { Col, Container, Row } from "react-bootstrap";
import { Compass, Feather, HeartHandshake, Sparkles, Waves, Wind } from "lucide-react";
import { useNavigate } from "react-router-dom";
import "./Landing.scss";

import fotoPag1 from "../../../../../Assets/Images/foto pag 1.jpg";
import calmBreath from "../../../../../Assets/Images/calm-breath.jpg";
import mindBodyHarmony from "../../../../../Assets/Images/mind-body-harmony.jpg";
import communityCircle from "../../../../../Assets/Images/community-circle.jpg";
import innerPeaceNature from "../../../../../Assets/Images/inner-peace-nature.jpg";
import fotoPag7 from "../../../../../Assets/Images/foto pag 7.jpg";

export default function LandingPage() {
    const navigate = useNavigate();
    const ctaTarget = "/subscripcion";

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
                    <div className="landing-hero-logo">
                        <Logo alt="VibraHeka Logo" width={190} height={190} />
                    </div>

                    <span className="landing-hero-pill">Tu espacio de calma y equilibrio</span>

                    <h1 className="main-headline">
                        Tu <strong>refugio online</strong> para volver a sentir paz, enfoque y energía en tu vida diaria
                    </h1>

                    <p className="hero-subtitle mx-auto">
                        Baja el ruido mental, recupera tu centro y avanza con apoyo real desde el primer día.
                    </p>

                    <div className="cta-wrapper">
                        <PrimaryButton
                            trackId="landing-hero"
                            label="Quiero unirme a VibraHeka"
                            variant="secondary"
                            onClick={() => navigate(ctaTarget)}
                        />
                    </div>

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

                            <Row className="justify-content-center text-center">
                                <Col lg={8}>
                                    <p className="landing-intro__lead">
                                        El cuerpo empieza a hablar cuando llevas demasiado tiempo acumulando tensión,
                                        preocupaciones o emociones que no han tenido espacio para salir. Y suele
                                        hacerlo de formas muy concretas:
                                    </p>
                                </Col>
                            </Row>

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
                                            label="Quiero empezar mi proceso"
                                            trackId="landing-transformacion-energia-bienestar"
                                            variant="secondary"
                                            onClick={() => navigate(ctaTarget)}
                                        />
                                    </div>
                                </Col>
                            </Row>
                        </Reveal>
                    </Container>
                </section>

                {/* ── Sección 4: Bloques Editoriales Alternados ──────────── */}
                <Container className="px-3 px-sm-4">
                    <Reveal>
                        <SideImageBlock
                            image={calmBreath}
                            imageAlt="Respiración consciente y calma interior"
                            imageLeft={false}
                            contentVerticalAlign="center"
                        >
                            <div className="landing-copy">
                                <span className="landing-kicker">Da el primer paso</span>
                                <h2>VibraHeka es para ti si quieres tomar la iniciativa para mejorar tu salud</h2>
                                <p className="section-subtitle">
                                    Si quieres dejar de sobrevivir en automático y volver a sentirte bien
                                </p>
                                <p>
                                    Si sientes que el estrés te supera, que tus emociones impactan tu cuerpo y que
                                    necesitas recuperar calma con apoyo real, este espacio está pensado para ti.
                                </p>
                                <p className="section-emphasis mb-0">Empieza hoy, y nota la diferencia en ti.</p>
                            </div>
                        </SideImageBlock>
                    </Reveal>

                    <BotanicalDivider />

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
                                <p>
                                    <strong>Tu bienestar</strong> no es suerte: se construye cada día con intención y
                                    dirección.
                                </p>
                                <p className="section-emphasis mb-0">Cuando te ordenas por dentro, todo empieza a fluir.</p>
                            </div>
                        </SideImageBlock>
                    </Reveal>

                    <BotanicalDivider variant="subtle" />

                    {/* ── Sección 5: Camino y Transformación ─────────────── */}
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
                                    En VibraHeka te ofrecemos una comunidad de apoyo donde podrás participar en
                                    multitud de actividades con el fin de hacerte más consciente de tus emociones y
                                    sensaciones. Además no estarás solo, recibirás acompañamiento cuando lo necesites.
                                    Todo esto para crear e integrar nuevos hábitos que se sostengan en el tiempo.
                                </p>
                                <p className="section-emphasis">Inicia tu camino hacia la calma.</p>
                                <div className="landing-copy__cta">
                                    <PrimaryButton
                                        label="Quiero empezar hoy"
                                        trackId="landing-empezar-hoy"
                                        variant="secondary"
                                        onClick={() => navigate(ctaTarget)}
                                    />
                                </div>
                            </div>
                        </SideImageBlock>
                    </Reveal>

                    <BotanicalDivider />

                    <Reveal>
                        <SideImageBlock
                            image={innerPeaceNature}
                            imageAlt="Serenidad, equilibrio emocional y paz en la naturaleza"
                            imageLeft={true}
                            contentVerticalAlign="center"
                        >
                            <div className="landing-copy">
                                <span className="landing-kicker">Comunidad y calma</span>
                                <h2>Transforma tus emociones</h2>
                                <p className="section-subtitle">
                                    Convierte el estrés en calma y la ansiedad en confianza y dirección
                                </p>
                                <p>
                                    En <strong>VibraHeka</strong> no vas solo: compartes, practicas y avanzas
                                    junto a personas que están en un camino similar al tuyo.
                                </p>
                                <p className="section-emphasis">La tranquilidad que buscas puede empezar hoy.</p>
                                <div className="landing-copy__cta">
                                    <PrimaryButton
                                        label="Quiero formar parte de VibraHeka"
                                        trackId="landing-formar-parte-vibraheka"
                                        variant="secondary"
                                        onClick={() => navigate(ctaTarget)}
                                    />
                                </div>
                            </div>
                        </SideImageBlock>
                    </Reveal>
                </Container>

                {/* ── Sección 6: Banda Diferenciadora ───────────────────── */}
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
                                <p className="section-emphasis landing-difference__emphasis mb-0">
                                    Método claro + apoyo real = resultados que se sienten.
                                </p>
                                <div className="landing-difference__cta mt-4 d-flex justify-content-center">
                                    <PrimaryButton
                                        label="Quiero vivir la experiencia"
                                        variant="secondary"
                                        onClick={() => navigate(ctaTarget)}
                                    />
                                </div>
                            </div>
                        </Reveal>
                    </Container>
                </section>

                {/* ── Sección 7: Cierre Sereno ──────────────────────────── */}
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
                                    Si has llegado hasta aquí, este puede ser tu momento para empezar un cambio real.
                                </p>
                                <p className="section-emphasis">Da el primer paso. Tu bienestar te está esperando.</p>
                                <div className="landing-copy__cta">
                                    <PrimaryButton
                                        label="Entrar ahora en VibraHeka"
                                        variant="secondary"
                                        onClick={() => navigate(ctaTarget)}
                                    />
                                </div>
                            </div>
                        </SideImageBlock>
                    </Reveal>
                </Container>
            </section>
        </div>
    );
}
