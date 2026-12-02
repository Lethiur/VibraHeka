import { Container } from "react-bootstrap";
import { useNavigate } from "react-router-dom";
import { Compass } from "lucide-react";
import PrimaryButton from "@core/Presentation/Components/atoms/PrimaryButton/PrimaryButton";
import "./NotFoundPage.scss";

export default function NotFoundPage() {
    const navigate = useNavigate();

    return (
        <section className="vh-not-found">
            <Container className="px-3 px-sm-4">
                <div className="vh-not-found__card">
                    <div className="vh-not-found__icon" aria-hidden="true">
                        <Compass size={28} />
                    </div>
                    <span className="vh-not-found__eyebrow">Error 404</span>
                    <h1>Esta página no existe o se ha movido</h1>
                    <p>
                        Respira hondo: puedes volver al inicio o descubrir nuestra membresía con 14 días de prueba
                        gratuita.
                    </p>
                    <div className="vh-not-found__actions">
                        <PrimaryButton
                            label="Volver al inicio"
                            variant="primary"
                            onClick={() => navigate("/")}
                        />
                        <PrimaryButton
                            label="Ver membresía"
                            variant="secondary"
                            onClick={() => navigate("/subscripcion/como-funciona")}
                        />
                    </div>
                </div>
            </Container>
        </section>
    );
}
