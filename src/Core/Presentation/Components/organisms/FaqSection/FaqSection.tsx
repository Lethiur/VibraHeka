import { useState } from "react";
import { Container } from "react-bootstrap";
import { ChevronDown } from "lucide-react";
import SectionHeader from "@core/Presentation/Components/atoms/SectionHeader/SectionHeader";
import "./FaqSection.scss";

const FAQ_ITEMS = [
    {
        question: "¿Qué diferencia hay entre la cuenta gratuita y la membresía de 22€/mes?",
        answer: "Crear tu cuenta en VibraHeka es totalmente gratis y te permite explorar la plataforma y el calendario. Para participar en los encuentros en directo, acceder a la biblioteca de grabaciones y entrar al grupo privado de WhatsApp, activas la membresía con 14 días de prueba gratuita (después 22€/mes).",
    },
    {
        question: "¿Cómo funcionan los 14 días de prueba gratuita y la cancelación?",
        answer: "Durante los primeros 14 días disfrutas de acceso completo sin pagar nada. No hay permanencia ni letra pequeña: si decides no continuar, puedes cancelar en un solo clic desde tu perfil antes de que termine el periodo de prueba.",
    },
    {
        question: "¿Qué pasa si no puedo asistir a una sesión en directo?",
        answer: "No pierdes nada. Todas las sesiones semanales en vivo quedan grabadas y disponibles en tu biblioteca privada de grabaciones para que practiques a tu ritmo y cuando mejor te venga.",
    },
    {
        question: "¿Necesito experiencia previa en meditación o terapias?",
        answer: "Para nada. Todas las sesiones están diseñadas para que puedas seguirlas desde cero, con indicaciones claras, cercanas y prácticas pensadas para aplicar en tu vida diaria.",
    },
];

export default function FaqSection() {
    const [openIndex, setOpenIndex] = useState<number | null>(0);

    return (
        <section className="vh-faq" aria-label="Preguntas frecuentes">
            <Container className="px-3 px-sm-4">
                <SectionHeader
                    eyebrow="Resolvemos tus dudas"
                    title="Preguntas frecuentes"
                    subtitle="Todo claro antes de dar el paso"
                />

                <div className="vh-faq__list">
                    {FAQ_ITEMS.map((item, idx) => {
                        const isOpen = openIndex === idx;
                        return (
                            <div className={`vh-faq__item ${isOpen ? "is-open" : ""}`} key={item.question}>
                                <button
                                    type="button"
                                    className="vh-faq__trigger"
                                    aria-expanded={isOpen}
                                    onClick={() => setOpenIndex(isOpen ? null : idx)}
                                >
                                    <span>{item.question}</span>
                                    <ChevronDown size={19} className="vh-faq__chevron" aria-hidden="true" />
                                </button>
                                {isOpen && (
                                    <div className="vh-faq__content">
                                        <p>{item.answer}</p>
                                    </div>
                                )}
                            </div>
                        );
                    })}
                </div>
            </Container>
        </section>
    );
}
