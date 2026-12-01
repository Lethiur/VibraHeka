import React from "react";
import { ArrowUpRight, MessageCircle } from "lucide-react";
import "./MemberWhatsAppNotice.scss";

const MemberWhatsAppNotice: React.FC = () => {
    return (
        <aside className="vh-member-whatsapp">
            <div className="vh-member-whatsapp__main">
                <div className="vh-member-whatsapp__icon-wrapper">
                    <MessageCircle size={26} className="vh-member-whatsapp__icon" />
                </div>
                <div className="vh-member-whatsapp__content">
                    <span className="vh-member-whatsapp__eyebrow">Comunidad privada</span>
                    <h3 className="vh-member-whatsapp__title">
                        Accesos a los encuentros en vivo
                    </h3>
                    <p className="vh-member-whatsapp__text">
                        Compartimos cada semana los enlaces de acceso directo en nuestro grupo exclusivo de WhatsApp.
                    </p>
                </div>
            </div>

            <a
                href="https://chat.whatsapp.com/CUGzjDoP9ISL6Rbdl3M9tw"
                target="_blank"
                rel="noopener noreferrer"
                className="vh-member-whatsapp__cta"
            >
                <span>Unirme al grupo de WhatsApp</span>
                <ArrowUpRight size={16} />
            </a>
        </aside>
    );
};

export default MemberWhatsAppNotice;
