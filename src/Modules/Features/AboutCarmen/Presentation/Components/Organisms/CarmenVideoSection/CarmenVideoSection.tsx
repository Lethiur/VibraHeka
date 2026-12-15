import { useTranslation } from "react-i18next";
import Reveal from "@core/Presentation/Components/molecules/Reveal/Reveal";
import SectionHeader from "@core/Presentation/Components/atoms/SectionHeader/SectionHeader";
import VideoPlayer from "@core/Presentation/Components/atoms/VideoPlayer/VideoPlayer";
import carmenTherapySession from "@/Assets/Images/carmen-therapy-session.jpg";
import { CARMEN_PROFILE } from "@/Modules/Features/AboutCarmen/Data/CarmenContent";

/**
 * Sección con el vídeo de presentación de Carmen Martín en VibraHeka.
 */
export default function CarmenVideoSection() {
    const { t } = useTranslation();

    return (
        <section className="carmen-video-section" aria-label={t("pages.about_carmen.video.aria_label")}>
            <Reveal>
                <SectionHeader
                    eyebrow={t("pages.about_carmen.video.eyebrow")}
                    title={t("pages.about_carmen.video.title")}
                    subtitle={t("pages.about_carmen.video.subtitle")}
                    align="center"
                />

                <div className="carmen-video-section__frame">
                    <VideoPlayer src={CARMEN_PROFILE.videoUrl} poster={carmenTherapySession} />
                </div>
            </Reveal>
        </section>
    );
}
