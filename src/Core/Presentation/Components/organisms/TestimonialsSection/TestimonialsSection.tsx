import { Col, Container, Row } from "react-bootstrap";
import { Star } from "lucide-react";
import SectionHeader from "@core/Presentation/Components/atoms/SectionHeader/SectionHeader";
import "./TestimonialsSection.scss";

const TESTIMONIALS = [
    {
        name: "María L.",
        role: "Miembro de VibraHeka",
        quote: "En la primera clase entendí que mi cuerpo guardaba estrés. A las pocas semanas, el dolor de espalda disminuyó notablemente.",
    },
    {
        name: "Sofía P.",
        role: "Practicando desde hace 2 meses",
        quote: "Sentí alivio inmediato en cuello y hombros durante la misma clase. Llevo 2 meses y mi cuerpo se siente completamente diferente.",
    },
    {
        name: "Ana S.",
        role: "Miembro de VibraHeka",
        quote: "Desde la primera clase aprendí a escuchar lo que mi cuerpo me dice y a liberar lo guardado. Me siento más liviana y con menos ansiedad.",
    },
];

export default function TestimonialsSection() {
    return (
        <section className="vh-testimonials" aria-label="Testimonios de la comunidad">
            <Container className="px-3 px-sm-4">
                <SectionHeader
                    eyebrow="Experiencias reales"
                    title="Lo que dicen quienes ya practican con nosotros"
                    subtitle="Cambios reales desde las primeras semanas"
                />

                <Row className="g-4">
                    {TESTIMONIALS.map((item) => (
                        <Col lg={4} md={6} key={item.name}>
                            <article className="vh-testimonial-card">
                                <div className="vh-testimonial-card__stars" aria-label="Valoración de 5 sobre 5">
                                    {[...Array(5)].map((_, idx) => (
                                        <Star key={idx} size={15} fill="currentColor" />
                                    ))}
                                </div>
                                <blockquote className="vh-testimonial-card__quote">
                                    “{item.quote}”
                                </blockquote>
                                <div className="vh-testimonial-card__author">
                                    <span className="vh-testimonial-card__avatar" aria-hidden="true">
                                        {item.name.charAt(0)}
                                    </span>
                                    <div>
                                        <strong className="vh-testimonial-card__name">{item.name}</strong>
                                        <span className="vh-testimonial-card__role">{item.role}</span>
                                    </div>
                                </div>
                            </article>
                        </Col>
                    ))}
                </Row>
            </Container>
        </section>
    );
}
