import { useState } from "react";

import {
    User,
    Save,
    RotateCcw,
    BookOpen,
    Trophy,
    Bookmark,
    NotebookPen,
    Target,
    Clock,
    CheckCircle,
    AlertCircle
} from "lucide-react";

import { subjects } from "../data/subjects";

import {
    getProfile,
    saveProfile,
    resetProfile,
    getInitials,
    DEFAULT_PROFILE,
    AVATAR_COLORS,
    SKILL_LEVELS
} from "../services/profileStorage";

import {
    getLearningAnalytics
} from "../services/analyticsEngine";

import "../styles/profile.css";

export default function Profile() {

    const [initial] = useState(() => {
        try {
            return {
                profile: getProfile(),
                error: ""
            };
        } catch {
            return {
                profile: { ...DEFAULT_PROFILE },
                error: "Unable to read saved profile."
            };
        }
    });

    const [profile, setProfile] = useState(
        initial.profile
    );

    const [message, setMessage] = useState("");
    const [error, setError] = useState(initial.error);

    const [stats] = useState(() => {
        try {
            return getLearningAnalytics();
        } catch {
            return null;
        }
    });

    function updateField(field, value) {
        setProfile(previous => ({
            ...previous,
            [field]: value
        }));

        setMessage("");
    }

    function toggleLanguage(language) {
        setProfile(previous => ({
            ...previous,

            preferredLanguages:
                previous.preferredLanguages.includes(language)

                ? previous.preferredLanguages.filter(
                    item => item !== language
                )

                : [
                    ...previous.preferredLanguages,
                    language
                ]
        }));

        setMessage("");
    }

    function handleSave(event) {
        event.preventDefault();

        try {
            const saved = saveProfile(profile);

            setProfile(saved);
            setError("");
            setMessage("Profile saved successfully.");
        } catch {
            setError("Unable to save profile.");
        }
    }

    function handleReset() {
        if (!window.confirm(
            "Reset your profile preferences? " +
            "Your learning records will not be deleted."
        )) return;

        try {
            setProfile(resetProfile());
            setError("");
            setMessage("Profile reset successfully.");
        } catch {
            setError("Unable to reset profile.");
        }
    }

    const statistics = [
        {
            label: "Completed Lessons",
            value: stats?.completedLessons ?? "—",
            icon: BookOpen
        },
        {
            label: "Completed Quizzes",
            value: stats?.quiz?.totalQuizzes ?? "—",
            icon: Trophy
        },
        {
            label: "Bookmarks",
            value: stats?.totalBookmarks ?? "—",
            icon: Bookmark
        },
        {
            label: "Personal Notes",
            value: stats?.totalNotes ?? "—",
            icon: NotebookPen
        }
    ];

    return (
        <div className="cb-profile">

            <header className="cb-profile-header">
                <User size={32} />

                <div>
                    <h1>My Profile</h1>
                    <p>
                        Personalize your learning workspace.
                    </p>
                </div>
            </header>

            {message && (
                <div className="cb-profile-success" role="status">
                    <CheckCircle size={18} />
                    {message}
                </div>
            )}

            {error && (
                <div className="cb-profile-error" role="alert">
                    <AlertCircle size={18} />
                    {error}
                </div>
            )}

            <section className="cb-profile-hero">

                <div
                    className="cb-profile-avatar"
                    style={{
                        backgroundColor: profile.avatarColor
                    }}
                >
                    {getInitials(profile.name)}
                </div>

                <div>
                    <h2>{profile.name || "Developer"}</h2>

                    <p>{profile.skillLevel} Developer</p>

                    <span>
                        {profile.learningGoal ||
                            "Set your learning goal"}
                    </span>
                </div>

            </section>

            <div className="cb-profile-stats">

                {statistics.map(item => {
                    const Icon = item.icon;

                    return (
                        <article
                            className="cb-profile-stat"
                            key={item.label}
                        >
                            <Icon size={25} />
                            <strong>{item.value}</strong>
                            <span>{item.label}</span>
                        </article>
                    );
                })}

            </div>

            {!stats && (
                <p role="status">
                    Learning statistics are currently unavailable.
                </p>
            )}

            <form onSubmit={handleSave}>

                <div className="cb-profile-grid">

                    <section className="cb-profile-card">

                        <h2>
                            <User size={22} />
                            Personal Information
                        </h2>

                        <label>
                            Display Name

                            <input
                                required
                                maxLength={50}
                                value={profile.name}
                                onChange={event =>
                                    updateField(
                                        "name",
                                        event.target.value
                                    )
                                }
                            />
                        </label>

                        <label>
                            About Me

                            <textarea
                                rows={4}
                                maxLength={300}
                                value={profile.bio}
                                placeholder="Describe your learning interests..."
                                onChange={event =>
                                    updateField(
                                        "bio",
                                        event.target.value
                                    )
                                }
                            />
                        </label>

                        <label>
                            Skill Level

                            <select
                                value={profile.skillLevel}
                                onChange={event =>
                                    updateField(
                                        "skillLevel",
                                        event.target.value
                                    )
                                }
                            >
                                {SKILL_LEVELS.map(level => (
                                    <option key={level}>
                                        {level}
                                    </option>
                                ))}
                            </select>
                        </label>

                        <p>Avatar Color</p>

                        <div className="cb-avatar-colors">

                            {AVATAR_COLORS.map(color => (
                                <button
                                    type="button"
                                    key={color}
                                    aria-label={`Avatar color ${color}`}
                                    aria-pressed={
                                        profile.avatarColor === color
                                    }
                                    className={
                                        profile.avatarColor === color
                                            ? "selected"
                                            : ""
                                    }
                                    style={{
                                        backgroundColor: color
                                    }}
                                    onClick={() =>
                                        updateField(
                                            "avatarColor",
                                            color
                                        )
                                    }
                                />
                            ))}

                        </div>

                    </section>

                    <section className="cb-profile-card">

                        <h2>
                            <Target size={22} />
                            Learning Preferences
                        </h2>

                        <label>
                            Learning Goal

                            <input
                                maxLength={150}
                                value={profile.learningGoal}
                                placeholder="Example: Full Stack Development"
                                onChange={event =>
                                    updateField(
                                        "learningGoal",
                                        event.target.value
                                    )
                                }
                            />
                        </label>

                        <label>
                            Daily Study Target

                            <select
                                value={profile.dailyTarget}
                                onChange={event =>
                                    updateField(
                                        "dailyTarget",
                                        Number(event.target.value)
                                    )
                                }
                            >
                                {[15, 30, 45, 60, 90, 120]
                                    .map(minutes => (
                                        <option
                                            key={minutes}
                                            value={minutes}
                                        >
                                            {minutes} minutes
                                        </option>
                                    ))}
                            </select>
                        </label>

                        <div className="cb-profile-target">
                            <Clock size={22} />

                            <span>
                                Daily goal: {profile.dailyTarget} minutes
                            </span>
                        </div>

                        <p>Preferred Programming Subjects</p>

                        <div className="cb-profile-languages">

                            {subjects.map(subject => (
                                <button
                                    type="button"
                                    key={subject.id}
                                    aria-pressed={
                                        profile.preferredLanguages
                                            .includes(subject.id)
                                    }
                                    className={
                                        profile.preferredLanguages
                                            .includes(subject.id)
                                            ? "selected"
                                            : ""
                                    }
                                    onClick={() =>
                                        toggleLanguage(subject.id)
                                    }
                                >
                                    {subject.name}
                                </button>
                            ))}

                        </div>

                    </section>

                </div>

                <div className="cb-profile-actions">

                    <button
                        type="submit"
                        className="cb-profile-save"
                    >
                        <Save size={18} />
                        Save Profile
                    </button>

                    <button
                        type="button"
                        className="cb-profile-reset"
                        onClick={handleReset}
                    >
                        <RotateCcw size={18} />
                        Reset Profile
                    </button>

                </div>

            </form>

            <p className="cb-profile-privacy">
                Your profile is stored locally on this device.
                It is not uploaded to a cloud server.
            </p>

        </div>
    );
}