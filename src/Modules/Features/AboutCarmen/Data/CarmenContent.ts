export type CarmenHighlightIconKey = "award" | "sparkles" | "heart-handshake";
export type CarmenTherapyIconKey = "sparkles" | "compass" | "waves";

export interface CarmenHighlight {
    id: string;
    labelKey: string;
    iconKey: CarmenHighlightIconKey;
}

export interface CarmenTherapy {
    id: string;
    titleKey: string;
    summaryParagraphKeys: string[];
    benefitKeys: string[];
    durationKey: string;
    iconKey: CarmenTherapyIconKey;
}

export const CARMEN_PROFILE = {
    nameKey: "pages.about_carmen.hero.name",
    eyebrowKey: "pages.about_carmen.hero.eyebrow",
    roleKey: "pages.about_carmen.hero.role",
    heroSummaryKey: "pages.about_carmen.hero.summary",
    imageAltKey: "pages.about_carmen.hero.image_alt",
    imageBadgeKey: "pages.about_carmen.hero.image_badge",
    quoteKey: "pages.about_carmen.story.quote",
    videoUrl: "https://vibraheka-user-material-main.s3.eu-west-1.amazonaws.com/carmen-martin/video.mp4",
} as const;

export const CARMEN_HIGHLIGHTS: CarmenHighlight[] = [
    {
        id: "founder",
        labelKey: "pages.about_carmen.highlights.founder",
        iconKey: "heart-handshake",
    },
    {
        id: "creator",
        labelKey: "pages.about_carmen.highlights.creator",
        iconKey: "sparkles",
    },
    {
        id: "experience",
        labelKey: "pages.about_carmen.highlights.experience",
        iconKey: "award",
    },
];

export const CARMEN_APPROACH_PARAGRAPH_KEYS: string[] = [
    "pages.about_carmen.story.approach.p1",
    "pages.about_carmen.story.approach.p2",
    "pages.about_carmen.story.approach.p3",
];

export const CARMEN_STORY_PARAGRAPH_KEYS: string[] = [
    "pages.about_carmen.story.paragraphs.p1",
    "pages.about_carmen.story.paragraphs.p2",
    "pages.about_carmen.story.paragraphs.p3",
];

export const CARMEN_THERAPIES: CarmenTherapy[] = [
    {
        id: "fisioterapia-energetica",
        titleKey: "pages.about_carmen.therapies.fisioterapia_energetica.title",
        summaryParagraphKeys: [
            "pages.about_carmen.therapies.fisioterapia_energetica.paragraphs.p1",
            "pages.about_carmen.therapies.fisioterapia_energetica.paragraphs.p2",
        ],
        benefitKeys: [
            "pages.about_carmen.therapies.fisioterapia_energetica.benefits.b1",
            "pages.about_carmen.therapies.fisioterapia_energetica.benefits.b2",
            "pages.about_carmen.therapies.fisioterapia_energetica.benefits.b3",
        ],
        durationKey: "pages.about_carmen.therapies.fisioterapia_energetica.duration",
        iconKey: "sparkles",
    },
    {
        id: "pendulo-hebreo",
        titleKey: "pages.about_carmen.therapies.pendulo_hebreo.title",
        summaryParagraphKeys: [
            "pages.about_carmen.therapies.pendulo_hebreo.paragraphs.p1",
            "pages.about_carmen.therapies.pendulo_hebreo.paragraphs.p2",
        ],
        benefitKeys: [
            "pages.about_carmen.therapies.pendulo_hebreo.benefits.b1",
            "pages.about_carmen.therapies.pendulo_hebreo.benefits.b2",
            "pages.about_carmen.therapies.pendulo_hebreo.benefits.b3",
        ],
        durationKey: "pages.about_carmen.therapies.pendulo_hebreo.duration",
        iconKey: "compass",
    },
    {
        id: "reiki-qi-gong",
        titleKey: "pages.about_carmen.therapies.reiki_qi_gong.title",
        summaryParagraphKeys: [
            "pages.about_carmen.therapies.reiki_qi_gong.paragraphs.p1",
            "pages.about_carmen.therapies.reiki_qi_gong.paragraphs.p2",
        ],
        benefitKeys: [
            "pages.about_carmen.therapies.reiki_qi_gong.benefits.b1",
            "pages.about_carmen.therapies.reiki_qi_gong.benefits.b2",
            "pages.about_carmen.therapies.reiki_qi_gong.benefits.b3",
        ],
        durationKey: "pages.about_carmen.therapies.reiki_qi_gong.duration",
        iconKey: "waves",
    },
];
