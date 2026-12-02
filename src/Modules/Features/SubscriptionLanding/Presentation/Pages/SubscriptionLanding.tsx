import { Container, Row, Col } from "react-bootstrap";
import { BrainCircuit, Eye, Feather, ShieldCheck, Sparkles, Users, Wind } from "lucide-react";
import "./SubscriptionLanding.scss";
import PrimaryButton from "@core/Presentation/Components/atoms/PrimaryButton/PrimaryButton.tsx";
import PageHero from "@core/Presentation/Components/molecules/PageHero/PageHero";
import SectionHeader from "@core/Presentation/Components/atoms/SectionHeader/SectionHeader";
import BotanicalDivider from "@core/Presentation/Components/atoms/BotanicalDivider/BotanicalDivider";
import { useNavigate } from "react-router-dom";
import calmBreath from "../../../../../Assets/Images/calm-breath.jpg";
import innerPeaceNature from "../../../../../Assets/Images/inner-peace-nature.jpg";
import heroCalmPause from "../../../../../Assets/Images/hero-calm-pause.jpg";

export default function SubscriptionLanding() {
    const navigate = useNavigate();

    const recognitions = [
        {
            icon: <BrainCircuit size={22} />,
            title: "La mirada cansada",
            description: "Sientes que has perdido la perspectiva.",
        },
        {
            icon: <Sparkles size={22} />,
            title: "El ruido interno",
            description: "No encuentras el interruptor mental.",
        },
        {
            icon: <Wind size={22} />,
            title: "El cuerpo rígido",
            description: "Tu musculatura retiene la carga.",
        },
    ];

    const normalizedStatements = [
        "Que es normal apretar la mandíbula.",
        "Que es normal no poder dejar de pensar.",
        "Que es normal llegar al final del día agotados y seguir sin desconectar.",
        "Como si no hubiera otra manera de vivir.",
    ];

    const reflectionStatements = [
        "Pero cuando algo se repite durante años, no siempre significa que sea normal.",
        "Puede que hayas aprendido a funcionar así.",
        "A seguir adelante aunque el cuerpo esté cansado.",
        "A ignorar ciertas molestias porque siempre están ahí.",
        "A convivir con el ruido mental porque ya forma parte de tu día a día.",
    ];

    const finalReflection = "Pero acostumbrarse a algo no significa que tenga que seguir siendo así.";

    const pillars = [
        {
            icon: <Eye size={20} />,
            title: "Ganar perspectiva",
            description: "Ver con claridad en qué momentos te aceleras y aprender a despejar el panorama cuando el día se complica.",
        },
        {
            icon: <Wind size={20} />,
            title: "Apagar el runrún",
            description: "Bajar las revoluciones de tu cabeza, silenciar ese diálogo interno que te exige llegar a todo y aprender a responder con más lógica.",
        },
        {
            icon: <Feather size={20} />,
            title: "Quitarle peso al cuerpo",
            description: "Aflojar la musculatura de golpe, liberando la rigidez de la mandíbula y aprender a soltar la tensión que acumulas de lunes a viernes.",
        },
    ];

    return (
        <div className="subscription-landing vh-page-section">
            <Container className="px-3 px-sm-4">
                <PageHero
                    eyebrow="Reconectar con tu calma"
                    title="Cuando vivir en tensión se vuelve normal"
                    subtitle="Cuando vivir en tensión se vuelve normal, acabamos creyendo que siempre hemos sido así."
                    image={heroCalmPause}
                    imageAlt="Momento de calma y respiración junto a la ventana"
                    imageBadge="14 días gratis · 22€/mes"
                    highlights={[
                        { icon: <Wind />, label: "Encuentros semanales en vivo" },
                        { icon: <Users />, label: "Comunidad cercana" },
                        { icon: <ShieldCheck />, label: "14 días gratis · Sin permanencia" },
                    ]}
                >
                    <PrimaryButton
                        label="Empezar prueba de 14 días gratis"
                        variant="primary"
                        onClick={() => navigate("/subscripcion/como-funciona")}
                    />
                </PageHero>

                {/* ── Composición editorial en 2 columnas ───────────────── */}
                <section className="subscription-landing__editorial-grid">
                    <Row className="g-4 g-lg-5 align-items-stretch">
                        <Col lg={6}>
                            <div className="subscription-landing__normal-card">
                                <span className="subscription-landing__card-kicker">Lo que a veces normalizamos</span>
                                <ul className="subscription-landing__normal-list">
                                    {normalizedStatements.map((statement) => (
                                        <li key={statement}>
                                            <span className="subscription-landing__dot" aria-hidden="true" />
                                            <span>{statement}</span>
                                        </li>
                                    ))}
                                </ul>
                                <div className="subscription-landing__normal-media">
                                    <img
                                        src={calmBreath}
                                        alt="Momento de respiración consciente junto a la ventana"
                                    />
                                </div>
                            </div>
                        </Col>

                        <Col lg={6}>
                            <div className="subscription-landing__reflection-panel">
                                <span className="subscription-landing__card-kicker">Pero hay otra forma</span>
                                <div className="subscription-landing__reflection-timeline">
                                    {reflectionStatements.map((statement, index) => (
                                        <div className="subscription-landing__reflection-step" key={statement}>
                                            <span className="subscription-landing__step-index">
                                                {String(index + 1).padStart(2, "0")}
                                            </span>
                                            <p>{statement}</p>
                                        </div>
                                    ))}
                                </div>

                                <blockquote className="subscription-landing__highlight-quote">
                                    {finalReflection}
                                </blockquote>
                            </div>
                        </Col>
                    </Row>
                </section>
            </Container>

            {/* ── Banda de reconocimiento ─────────────────────────────── */}
            <section className="landing-attention-band">
                <Container className="px-3 px-sm-4">
                    <SectionHeader
                        eyebrow="Escucha tu momento"
                        title="¿Te reconoces en este momento?"
                    />
                    <Row className="g-4 justify-content-center">
                        {recognitions.map((item) => (
                            <Col md={4} key={item.title}>
                                <article className="subscription-landing__recognition-card">
                                    <div className="subscription-landing__recognition-card-icon">{item.icon}</div>
                                    <h3>{item.title}</h3>
                                    <p>{item.description}</p>
                                </article>
                            </Col>
                        ))}
                    </Row>
                    <div className="subscription-landing__band-closing text-center">
                        <p>
                            Si te identificas con alguna de estas situaciones, VibraHeka te da el respaldo de un
                            grupo que camina a tu mismo ritmo.
                        </p>
                        <p className="subtitle mb-0">
                            Un espacio para recuperar el timón de tu día a día, despejar la mente y aflojar el cuerpo.
                        </p>
                    </div>
                </Container>
            </section>

            {/* ── ¿Qué es VibraHeka? ─────────────────────────────────── */}
            <Container className="px-3 px-sm-4">
                <section className="subscription-landing__what-is">
                    <SectionHeader
                        eyebrow="Un refugio práctico"
                        title="¿Qué es VibraHeka?"
                        subtitle="VibraHeka es un espacio online para parar dos veces a la semana."
                    />

                    <Row className="justify-content-center mb-5">
                        <Col lg={9} className="text-center">
                            <p className="subscription-landing__lead">
                                Un lugar de práctica en vivo diseñado para darte un respiro, amortiguar el impacto de la
                                rutina y recuperar el control cuando sientes que todo se desborda.
                            </p>
                            <p className="subscription-landing__lead mb-0">
                                Aquí no venimos a acumular más información ni a darte tareas pendientes. Nos encontramos
                                dos veces por semana —una para la clase con la propuesta práctica y otra para el
                                espacio de revisión—, dándote el respaldo de un grupo que camina a tu mismo ritmo para:
                            </p>
                        </Col>
                    </Row>

                    <Row className="g-4 mb-5">
                        {pillars.map((pillar) => (
                            <Col lg={4} key={pillar.title}>
                                <article className="subscription-landing__pillar-card">
                                    <div className="subscription-landing__pillar-icon">{pillar.icon}</div>
                                    <h3>{pillar.title}</h3>
                                    <p>{pillar.description}</p>
                                </article>
                            </Col>
                        ))}
                    </Row>

                    <BotanicalDivider />

                    <article className="subscription-landing__manifesto">
                        <Row className="g-4 g-lg-5 align-items-center">
                            <Col lg={5}>
                                <div className="subscription-landing__manifesto-media">
                                    <img
                                        src={innerPeaceNature}
                                        alt="Serenidad y claridad en equilibrio"
                                    />
                                </div>
                            </Col>
                            <Col lg={7}>
                                <div className="subscription-landing__manifesto-copy">
                                    <p>No es un curso para rellenar tus horas libres.</p>
                                    <p>No es teoría para que la archives en una carpeta.</p>
                                    <p>
                                        Es un espacio semanal para aprender cómo actuar cuando estás bajo presión y
                                        dejar de normalizar ese desgaste constante de vivir siempre a la defensiva.
                                    </p>
                                    <p>
                                        No necesitas dar un giro de 180 grados a tu vida. Solo necesitas dejar de ir a
                                        remolque y recuperar el control de tu día a día.
                                    </p>
                                    <p className="section-emphasis">
                                        Si te has reconocido en alguna de estas situaciones, ahora puedes descubrir
                                        cómo trabajamos dentro de VibraHeka.
                                    </p>
                                    <div className="subscription-landing__cta-row">
                                        <PrimaryButton
                                            label="Quiero conocer VibraHeka"
                                            variant="primary"
                                            fullWidth
                                            onClick={() => navigate("/subscripcion/como-funciona")}
                                        />
                                    </div>
                                </div>
                            </Col>
                        </Row>
                    </article>
                </section>
            </Container>
        </div>
    );
}
