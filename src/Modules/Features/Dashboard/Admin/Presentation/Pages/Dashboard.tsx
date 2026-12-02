import { Col, Container, Row } from "react-bootstrap";
import { Link } from "react-router-dom";
import { ArrowRight, Calendar, Film, Layers, Mail, FileText, Users } from "lucide-react";
import "./Dashboard.scss";

const QUICK_LINKS = [
    {
        title: "Grabaciones",
        description: "Sube, activa o gestiona el catálogo de sesiones bajo demanda.",
        to: "/admin/recordings",
        icon: <Film size={22} />,
    },
    {
        title: "Eventos",
        description: "Programa encuentros en directo, horarios y disponibilidad.",
        to: "/admin/events",
        icon: <Calendar size={22} />,
    },
    {
        title: "Planes de suscripción",
        description: "Administra planes, precios e intervalos de facturación.",
        to: "/admin/subscription-plans",
        icon: <Layers size={22} />,
    },
    {
        title: "Emails transaccionales",
        description: "Asigna qué plantilla se envía en cada evento del usuario.",
        to: "/admin/emails",
        icon: <Mail size={22} />,
    },
    {
        title: "Plantillas de correo",
        description: "Crea y edita el contenido visual de tus correos.",
        to: "/admin/emails/templates",
        icon: <FileText size={22} />,
    },
    {
        title: "Terapeutas",
        description: "Gestiona el equipo de terapeutas de VibraHeka.",
        to: "/admin/therapists",
        icon: <Users size={22} />,
    },
];

export default function Dashboard() {
    return (
        <Container fluid className="dashboard-page py-3 py-md-4">
            <div className="dashboard-header vh-surface-card mb-4">
                <span className="dashboard-header__eyebrow">Panel de administración</span>
                <h1 className="mb-2">Bienvenido al centro de control</h1>
                <p className="mb-0">
                    Accede rápidamente a la gestión de contenidos, suscripciones, comunicaciones y equipo.
                </p>
            </div>

            <Row className="g-4">
                {QUICK_LINKS.map((item) => (
                    <Col xs={12} sm={6} xl={4} key={item.to}>
                        <Link to={item.to} className="dashboard-card">
                            <div className="dashboard-card__icon">{item.icon}</div>
                            <div className="dashboard-card__body">
                                <h2>{item.title}</h2>
                                <p>{item.description}</p>
                            </div>
                            <span className="dashboard-card__action">
                                Gestionar <ArrowRight size={15} />
                            </span>
                        </Link>
                    </Col>
                ))}
            </Row>
        </Container>
    );
}
