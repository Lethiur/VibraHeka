import React, { useMemo, useState } from "react";
import { RecordingEntity } from "@/Modules/Features/Recordings/User/Domain/Entities/RecordingEntity";
import { RecordingType } from "@/Modules/Features/Recordings/User/Domain/Enums/RecordingType";
import RecordingCard from "../RecordingCard/RecordingCard";
import { Row, Col } from "react-bootstrap";
import { Compass, Film, GraduationCap, Sparkles } from "lucide-react";
import "./RecordingsList.scss";

interface RecordingsListProps {
    recordings: RecordingEntity[];
    isAuthenticated: boolean;
    hasActiveSubscription: boolean;
    onPlay: (recording: RecordingEntity) => void;
    onSubscribe: () => void;
    isLoadingUrl?: boolean;
    isSubscribeLoading?: boolean;
}

const getTypeMeta = (type: RecordingType | string | number): { label: string; icon: React.ReactNode } => {
    const typeValue = typeof type === "string" ? parseInt(type, 10) : type;
    switch (typeValue) {
        case RecordingType.MEDITACION:
            return { label: "Meditaciones", icon: <Sparkles size={18} /> };
        case RecordingType.MASTERCLASS:
            return { label: "Masterclasses", icon: <GraduationCap size={18} /> };
        case RecordingType.TALLER:
            return { label: "Talleres", icon: <Compass size={18} /> };
        default:
            return { label: "Otras grabaciones", icon: <Film size={18} /> };
    }
};

const RecordingsList: React.FC<RecordingsListProps> = ({
    recordings,
    isAuthenticated,
    hasActiveSubscription,
    onPlay,
    onSubscribe,
    isLoadingUrl = false,
    isSubscribeLoading = false,
}) => {
    const [selectedType, setSelectedType] = useState<number | "all">("all");

    const groupedRecordings = useMemo(() => {
        const groups: Record<number, RecordingEntity[]> = {};
        recordings.forEach((recording) => {
            const key = typeof recording.Type === "string" ? parseInt(recording.Type, 10) : recording.Type;
            if (!groups[key]) groups[key] = [];
            groups[key].push(recording);
        });
        return groups;
    }, [recordings]);

    const groupEntries = useMemo(() => Object.entries(groupedRecordings), [groupedRecordings]);

    const visibleEntries = useMemo(() => {
        if (selectedType === "all") return groupEntries;
        return groupEntries.filter(([type]) => Number(type) === selectedType);
    }, [groupEntries, selectedType]);

    if (recordings.length === 0) {
        return (
            <div className="recordings-list__empty">
                <div className="recordings-list__empty-icon">
                    <Film size={28} />
                </div>
                <h3>Próximamente nuevas sesiones</h3>
                <p>Estamos preparando nuevas grabaciones para acompañarte en tu práctica diaria.</p>
            </div>
        );
    }

    if (!isAuthenticated) {
        return <></>;
    }

    return (
        <div className="recordings-list">
            {groupEntries.length > 1 && (
                <div className="recordings-list__filters" role="tablist" aria-label="Filtrar grabaciones por categoría">
                    <button
                        type="button"
                        role="tab"
                        aria-selected={selectedType === "all"}
                        className={`recordings-list__filter-pill ${selectedType === "all" ? "is-active" : ""}`}
                        onClick={() => setSelectedType("all")}
                    >
                        <span>Todas</span>
                        <span className="recordings-list__filter-count">{recordings.length}</span>
                    </button>
                    {groupEntries.map(([type, items]) => {
                        const typeNum = Number(type);
                        const meta = getTypeMeta(typeNum);
                        const isActive = selectedType === typeNum;
                        return (
                            <button
                                key={type}
                                type="button"
                                role="tab"
                                aria-selected={isActive}
                                className={`recordings-list__filter-pill ${isActive ? "is-active" : ""}`}
                                onClick={() => setSelectedType(typeNum)}
                            >
                                {meta.icon}
                                <span>{meta.label}</span>
                                <span className="recordings-list__filter-count">{items.length}</span>
                            </button>
                        );
                    })}
                </div>
            )}

            {visibleEntries.map(([type, items]) => {
                const meta = getTypeMeta(Number(type));
                const countLabel = items.length === 1 ? "1 sesión" : `${items.length} sesiones`;

                return (
                    <section key={type} className="recordings-list__section">
                        <header className="recordings-list__section-header">
                            <div className="recordings-list__section-title-group">
                                <span className="recordings-list__section-icon">{meta.icon}</span>
                                <h2 className="recordings-list__section-title">{meta.label}</h2>
                            </div>
                            <span className="recordings-list__section-count">{countLabel}</span>
                        </header>
                        <Row className="g-4">
                            {items.map((recording) => (
                                <Col key={recording.Id} xs={12} md={6} lg={4}>
                                    <RecordingCard
                                        recording={recording}
                                        isAuthenticated={isAuthenticated}
                                        hasActiveSubscription={hasActiveSubscription}
                                        onPlay={onPlay}
                                        onSubscribe={onSubscribe}
                                        isLoadingUrl={isLoadingUrl}
                                        isSubscribeLoading={isSubscribeLoading}
                                    />
                                </Col>
                            ))}
                        </Row>
                    </section>
                );
            })}
        </div>
    );
};

export default RecordingsList;
