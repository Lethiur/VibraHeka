import React from "react";
import { Container } from "react-bootstrap";
import PrimaryButton from "@core/Presentation/Components/atoms/PrimaryButton/PrimaryButton";
import "./ErrorBoundary.scss";

interface ErrorBoundaryProps {
    children: React.ReactNode;
}

interface ErrorBoundaryState {
    hasError: boolean;
}

export default class ErrorBoundary extends React.Component<ErrorBoundaryProps, ErrorBoundaryState> {
    constructor(props: ErrorBoundaryProps) {
        super(props);
        this.state = { hasError: false };
    }

    static getDerivedStateFromError(): ErrorBoundaryState {
        return { hasError: true };
    }

    componentDidCatch(error: Error, info: React.ErrorInfo): void {
        console.error("Unhandled UI error:", error, info);
    }

    private handleReload = () => {
        this.setState({ hasError: false });
        window.location.href = "/";
    };

    render() {
        if (this.state.hasError) {
            return (
                <section className="vh-error-boundary">
                    <Container className="px-3 px-sm-4">
                        <div className="vh-error-boundary__card">
                            <span className="vh-error-boundary__eyebrow">Algo ha salido mal</span>
                            <h1>Ha ocurrido un error inesperado</h1>
                            <p>
                                Sentimos las molestias. Puedes recargar la página o volver al inicio para continuar tu
                                experiencia en VibraHeka.
                            </p>
                            <div className="vh-error-boundary__actions">
                                <PrimaryButton
                                    label="Volver al inicio"
                                    variant="primary"
                                    onClick={this.handleReload}
                                />
                            </div>
                        </div>
                    </Container>
                </section>
            );
        }

        return this.props.children;
    }
}
