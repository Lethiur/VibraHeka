import React from "react";
import { Link } from "react-router-dom";
import { CalendarDays, Clock, User } from "lucide-react";
import { ACTIVITIES_DATA, Activity, ActivityWeek } from "../../../Data/ActivitiesData";
import "./Calendar.scss";

const DAY_KEYS: Array<keyof ActivityWeek["activities"]> = [
    "wednesday",
    "thursday",
    "friday",
    "saturday",
];

function getWeekActivities(week: ActivityWeek): Activity[] {
    return DAY_KEYS
        .map((key) => week.activities[key])
        .filter((activity): activity is Activity => Boolean(activity));
}

function getFormatTone(format: string): "sage" | "iris" {
    const normalized = format.toLowerCase();
    if (normalized.includes("taller") || normalized.includes("clase")) {
        return "sage";
    }
    return "iris";
}

const Calendar: React.FC = () => {
    return (
        <div className="vh-agenda">
            {ACTIVITIES_DATA.map((week: ActivityWeek, index: number) => {
                const sessions = getWeekActivities(week);
                const countLabel =
                    sessions.length === 1 ? "1 encuentro" : `${sessions.length} encuentros`;

                return (
                    <section className="vh-agenda__week" key={`${week.label}-${index}`}>
                        <header className="vh-agenda__week-header">
                            <div className="vh-agenda__week-meta">
                                <span className="vh-agenda__week-badge">{week.label}</span>
                                <h2 className="vh-agenda__week-theme">{week.theme}</h2>
                            </div>
                            <span className="vh-agenda__week-count">{countLabel}</span>
                        </header>

                        <div className="vh-agenda__grid">
                            {sessions.map((activity) => (
                                <ActivityCard
                                    key={`${week.label}-${activity.day}-${activity.title}`}
                                    activity={activity}
                                />
                            ))}
                        </div>
                    </section>
                );
            })}
        </div>
    );
};

interface ActivityCardProps {
    activity: Activity;
}

const ActivityCard: React.FC<ActivityCardProps> = ({ activity }) => {
    const timeSlots = activity.time
        .split("|")
        .map((slot) => slot.trim())
        .filter(Boolean);
    const formatTone = getFormatTone(activity.format);

    return (
        <article className="vh-agenda__card">
            <div className="vh-agenda__card-top">
                <span className="vh-agenda__date-pill">
                    <CalendarDays size={14} />
                    <span>
                        {activity.weekday} · Día {activity.day}
                    </span>
                </span>
                <span className={`vh-agenda__format-pill vh-agenda__format-pill--${formatTone}`}>
                    {activity.format}
                </span>
            </div>

            <h3 className="vh-agenda__card-title">{activity.title}</h3>

            <div className="vh-agenda__therapist">
                <User size={15} />
                <span>
                    {activity.therapistHandle ? (
                        <Link
                            to={`/terapeutas/${activity.therapistHandle}`}
                            className="vh-agenda__therapist-link"
                        >
                            {activity.therapist}
                        </Link>
                    ) : (
                        activity.therapist
                    )}
                    {activity.extraTherapistHandle && (
                        <>
                            {" y "}
                            <Link
                                to={`/terapeutas/${activity.extraTherapistHandle}`}
                                className="vh-agenda__therapist-link"
                            >
                                Luis Galvis
                            </Link>
                        </>
                    )}
                </span>
            </div>

            <div className="vh-agenda__schedule">
                <span className="vh-agenda__schedule-label">
                    <Clock size={14} /> Horarios
                </span>
                <div className="vh-agenda__time-chips">
                    {timeSlots.map((slot) => (
                        <span className="vh-agenda__time-chip" key={slot}>
                            {slot}
                        </span>
                    ))}
                </div>
            </div>
        </article>
    );
};

export default Calendar;
