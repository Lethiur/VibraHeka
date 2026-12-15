import { useTranslation } from "react-i18next";
import Reveal from "@core/Presentation/Components/molecules/Reveal/Reveal";
import SideImageBlock from "@core/Presentation/Components/organisms/SideImageBlock/SideImageBlock";
import SectionHeader from "@core/Presentation/Components/atoms/SectionHeader/SectionHeader";
import carmenStoryPortrait from "@/Assets/Images/carmen-story-portrait.jpg";
import {
    CARMEN_APPROACH_PARAGRAPH_KEYS,
    CARMEN_PROFILE,
    CARMEN_STORY_PARAGRAPH_KEYS,
} from "@/Modules/Features/AboutCarmen/Data/CarmenContent";

/**
 * Sección editorial con la historia personal, enfoque corporal-energético y cita guía de Carmen Martín.
 */
export default function CarmenStorySection() {
    const { t } = useTranslation();

    return (
        <section className="carmen-story-section" aria-labelledby="carmen-story-heading">
            <Reveal>
                <SideImageBlock
                    image={carmenStoryPortrait}
                    imageAlt={t("pages.about_carmen.story.image_alt")}
                    imageLeft={true}
                    contentVerticalAlign="center"
                >
                    <div className="carmen-story-section__content">
                        <SectionHeader
                            eyebrow={t("pages.about_carmen.story.eyebrow")}
                            title={<span id="carmen-story-heading">{t("pages.about_carmen.story.title")}</span>}
                            subtitle={t("pages.about_carmen.story.subtitle")}
                            align="left"
                            className="carmen-story-section__header"
                        />

                        <div className="carmen-story-section__copy">
                            {CARMEN_STORY_PARAGRAPH_KEYS.map((paragraphKey) => (
                                <p key={paragraphKey}>{t(paragraphKey)}</p>
                            ))}

                            {CARMEN_APPROACH_PARAGRAPH_KEYS.map((paragraphKey) => (
                                <p key={paragraphKey}>{t(paragraphKey)}</p>
                            ))}
                        </div>

                        <blockquote className="carmen-story-section__quote">
                            <span className="carmen-story-section__quote-mark" aria-hidden="true">
                                “
                            </span>
                            <p className="mb-0">{t(CARMEN_PROFILE.quoteKey)}</p>
                        </blockquote>
                    </div>
                </SideImageBlock>
            </Reveal>
        </section>
    );
}
