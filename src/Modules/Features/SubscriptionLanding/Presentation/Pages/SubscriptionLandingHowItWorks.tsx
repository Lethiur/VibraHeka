import { Container, Row, Col } from "react-bootstrap";
import { useNavigate } from "react-router-dom";
import { useAtomValue } from "jotai";
import { useEffect, useState } from "react";
import {
    BadgePercent,
    BrainCircuit,
    CalendarCheck,
    CheckCircle2,
    Clock,
    RefreshCcw,
    ShieldCheck,
    Sparkles,
    Users,
    Video,
} from "lucide-react";
import "./SubscriptionLanding.scss";
import PrimaryButton from "@core/Presentation/Components/atoms/PrimaryButton/PrimaryButton.tsx";
import PageHero from "@core/Presentation/Components/molecules/PageHero/PageHero";
import SectionHeader from "@core/Presentation/Components/atoms/SectionHeader/SectionHeader";
import BotanicalDivider from "@core/Presentation/Components/atoms/BotanicalDivider/BotanicalDivider";
import TestimonialsSection from "@core/Presentation/Components/organisms/TestimonialsSection/TestimonialsSection";
import FaqSection from "@core/Presentation/Components/organisms/FaqSection/FaqSection";
import { isAuthenticatedAtom } from "@core/Presentation/Storage/AuthAtom.ts";
import { SubscriptionStatus } from "@users/Domain/Enums/SubscriptionStatus";
import UseSubscribe from "@users/Presentation/Hooks/UseSubscribe";
import UseGetSubscription from "@users/Presentation/Hooks/UseGetSubscription";
import heroMethod from "../../../../../Assets/Images/hero-method.jpg";

export default function SubscriptionLandingHowItWorks() {
    const navigate = useNavigate();
    const isAuthenticated = useAtomValue(isAuthenticatedAtom);
    const { checkoutURL, loading: subscribeLoading, subscribe } = UseSubscribe();
    const { subscription, loading: subscriptionLoading, getSubscription } = UseGetSubscription();
    const [isProcessing, setIsProcessing] = useState(false);
    const [timeLeft, setTimeLeft] = useState<{ h: number; m: number; s: number }>({ h: 0, m: 0, s: 0 });
    const [isOfferExpired, setIsOfferExpired] = useState(false);

    useEffect(() => {
        const calculateTimeLeft = () => {
            const now = new Date();
            const target = new Date("2026-05-31T21:00:00Z");
            const difference = target.getTime() - now.getTime();

            if (difference <= 0) {
                setIsOfferExpired(true);
                setTimeLeft({ h: 0, m: 0, s: 0 });
                return;
            }

            setTimeLeft({
                h: Math.floor(difference / (1000 * 60 * 60)),
                m: Math.floor((difference / (1000 * 60)) % 60),
                s: Math.floor((difference / 1000) % 60),
            });
            setIsOfferExpired(false);
        };

        calculateTimeLeft();
        const timer = setInterval(calculateTimeLeft, 1000);
        return () => clearInterval(timer);
    }, []);

    useEffect(() => {
        if (isAuthenticated && !subscription) {
            getSubscription();
        }
    }, [isAuthenticated]);

    useEffect(() => {
        if (checkoutURL) {
            window.open(checkoutURL, "_self");
        }
    }, [checkoutURL]);

    const handleSubscribeAction = () => {
        if (!isAuthenticated) {
            navigate("/registro?redirect=/subscripcion/como-funciona");
            return;
        }

        if (subscription?.isActive() || subscription?.SubscriptionStatus === SubscriptionStatus.TO_BE_CANCELLED) {
            navigate("/profile/me");
            return;
        }

        setIsProcessing(true);
        subscribe();
    };

    const hasActiveMembership =
        isAuthenticated &&
        (subscription?.isActive() || subscription?.SubscriptionStatus === SubscriptionStatus.TO_BE_CANCELLED);

    const isLoading = isProcessing || subscribeLoading || (isAuthenticated && subscriptionLoading);

    const features = [
        {
            icon: <Sparkles size={22} />,
            title: "VibraHeka no es para consumir contenido, es para aplicarlo en tu vida diaria.",
            description:
                "Cada semana nos enfocamos en un tema concreto: abrimos con una clase para plantear en qué vamos a trabajar, te proponemos las prácticas para que las vayas asimilando en tu rutina y, a la semana, nos volvemos a reunir en un espacio de acompañamiento para compartir cómo te has sentido, qué has aprendido y de qué te has dado cuenta.",
        },
        {
            icon: <BrainCircuit size={22} />,
            title: "Un lugar donde, si algo te ha incomodado, te explicamos el porqué y te damos pautas para saber manejarlo.",
            description: "",
        },
    ];

    const includes = [
        {
            icon: <Video size={20} />,
            title: "Encuentros online en directo",
            description: "Acceso en vivo a las meditaciones, clases y talleres programados cada semana (de jueves a sábado).",
        },
        {
            icon: <RefreshCcw size={20} />,
            title: "Biblioteca de grabaciones",
            description: "Grabaciones de los directos semanales por si te los pierdes.",
        },
        {
            icon: <Users size={20} />,
            title: "Grupo privado de WhatsApp",
            description: "Para compartir con personas en tu mismo camino.",
        },
        {
            icon: <BadgePercent size={20} />,
            title: "Ventajas exclusivas",
            description: "Acceso preferente y descuentos en terapias o actividades del equipo.",
        },
        {
            icon: <CalendarCheck size={20} />,
            title: "Actividades gratuitas",
            description:
                "Acceso inmediato y sin coste a la mayoría de actividades programadas y con descuento en la programación con coste.",
        },
        {
            icon: <CheckCircle2 size={20} />,
            title: "Cero riesgo",
            description: "14 días de prueba gratuitos y sin permanencia. Cancela en un clic cuando lo desees.",
        },
    ];

    return (
        <div className="subscription-landing vh-page-section">
            <Container className="px-3 px-sm-4">
                <PageHero
                    eyebrow="Nuestro ritmo semanal"
                    title="Cómo funciona"
                    subtitle="Un método práctico y humano para llevar la calma a tu día a día sin saturarte."
                    image={heroMethod}
                    imageAlt="Cuaderno de práctica, té herbal y lavanda en luz de mañana"
                    imageBadge="14 días gratis"
                    highlights={[
                        { icon: <Video />, label: "Directos semanales (Jue–Sáb)" },
                        { icon: <RefreshCcw />, label: "Grabaciones incluidas" },
                        { icon: <CheckCircle2 />, label: "14 días de prueba gratuita" },
                    ]}
                />

                <section className="subscription-landing__copy-block subscription-landing__copy-block--intro">
                    {features.map((feature) => (
                        <article className="subscription-landing__feature" key={feature.title}>
                            <div className="subscription-landing__feature-icon">{feature.icon}</div>
                            <div>
                                <p className="subscription-landing__feature-title">{feature.title}</p>
                                {feature.description && <p>{feature.description}</p>}
                            </div>
                        </article>
                    ))}
                </section>

                <BotanicalDivider />

                <section className="subscription-landing__copy-block">
                    <SectionHeader eyebrow="Tu membresía" title="Qué encontrarás dentro" />
                    <Row className="g-4">
                        {includes.map((item) => (
                            <Col md={6} lg={4} key={item.title}>
                                <article className="subscription-landing__feature-card">
                                    <div className="subscription-landing__feature-card-icon">{item.icon}</div>
                                    <h3>{item.title}</h3>
                                    <p>{item.description}</p>
                                </article>
                            </Col>
                        ))}
                    </Row>
                </section>

                <BotanicalDivider variant="subtle" />

                <section className="subscription-landing__pricing-section">
                    <div className="w-100 d-flex flex-column align-items-center">
                        <SectionHeader eyebrow="Tu espacio semanal" title="Da el paso" />
                        <div
                            className={`subscription-landing__pricing-card subscription-landing__pricing-card--modern ${
                                isOfferExpired ? "is-expired" : ""
                            }`}
                        >
                            <div className="subscription-landing__pricing-card-topline">
                                <span className="subscription-landing__pricing-plan">Empieza hoy · Plan Mensual</span>
                                {!isOfferExpired && (
                                    <span className="subscription-landing__offer-pill">Oferta especial</span>
                                )}
                            </div>

                            <div className="subscription-landing__pricing-card-price">
                                {!isOfferExpired && (
                                    <span className="subscription-landing__pricing-card-price-old">22€</span>
                                )}
                                <span className="subscription-landing__pricing-card-price-new">
                                    {isOfferExpired ? "22€" : "17€"}
                                    <small>/mes</small>
                                </span>
                            </div>

                            {!isOfferExpired && (
                                <div className="subscription-landing__pricing-card-countdown">
                                    <p className="subscription-landing__pricing-card-countdown-label">
                                        <Clock size={16} /> La oferta finaliza en:
                                    </p>
                                    <div className="subscription-landing__pricing-card-countdown-timer">
                                        <div className="unit">
                                            <span>{String(timeLeft.h).padStart(2, "0")}</span>
                                            <small>h</small>
                                        </div>
                                        <span className="sep">:</span>
                                        <div className="unit">
                                            <span>{String(timeLeft.m).padStart(2, "0")}</span>
                                            <small>m</small>
                                        </div>
                                        <span className="sep">:</span>
                                        <div className="unit">
                                            <span>{String(timeLeft.s).padStart(2, "0")}</span>
                                            <small>s</small>
                                        </div>
                                    </div>
                                </div>
                            )}

                            <div className="subscription-landing__pricing-card-trial">
                                <h3>14 días de prueba gratuita</h3>
                                <p>
                                    Prueba la plataforma, explora los contenidos y participa en las actividades. Después
                                    decide si quieres continuar. Sin permanencia. Puedes cancelar cuando quieras.
                                </p>
                            </div>

                            <div className="subscription-landing__pricing-card-cta">
                                <PrimaryButton
                                    label={
                                        isLoading
                                            ? "Comprobando tu membresía..."
                                            : hasActiveMembership
                                                ? "Ya tienes tu membresía activa · Ir a Mi Perfil"
                                                : "Empezar prueba gratuita"
                                    }
                                    variant="primary"
                                    fullWidth
                                    onClick={handleSubscribeAction}
                                    disabled={isLoading}
                                />
                            </div>

                            <div className="subscription-landing__pricing-card-guarantee">
                                <ShieldCheck size={16} /> Pago seguro gestionado por Stripe
                            </div>
                        </div>
                    </div>
                </section>
            </Container>

            <TestimonialsSection />
            <FaqSection />
        </div>
    );
}
