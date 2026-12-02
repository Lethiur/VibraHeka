import { ReactNode } from "react";
import "./AuthLayout.scss";
import { Card, Col, Container, Row } from "react-bootstrap";
import Logo from "@core/Presentation/Components/atoms/Logo/Logo";

interface AuthLayoutProps {
    title: string;
    subtitle?: string;
    children: ReactNode;
}

export default function AuthLayout({ title, subtitle, children }: AuthLayoutProps) {
    return (
        <Container className="auth-layout">
            <Row className="justify-content-center align-items-center auth-layout__row">
                <Col xs={12} sm={11} md={9} lg={7} xl={6} xxl={5}>
                    <Card className="auth-layout__card vh-surface-card">
                        <Card.Body className="auth-layout__card-body">
                            <header className="auth-layout__head text-center">
                                <div className="auth-layout__logo">
                                    <Logo alt="VibraHeka Logo" width={64} height={64} />
                                </div>
                                <h1 className="type-title">{title}</h1>
                                {subtitle && <p className="type-subtitle auth-layout__subtitle">{subtitle}</p>}
                            </header>
                            {children}
                        </Card.Body>
                    </Card>
                </Col>
            </Row>
        </Container>
    );
}
