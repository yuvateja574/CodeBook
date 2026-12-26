
import {
    useState,
    useEffect,
    useCallback
} from "react";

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

import {
    subjects
} from "../data/subjects";

import {
    getInitials,
    DEFAULT_PROFILE,
    AVATAR_COLORS,
    SKILL_LEVELS
} from "../services/accountProfileStorage.js";

import {
    useProfileStorage
} from "../hooks/useProfileStorage.js";

import {
    useAnalytics
} from "../hooks/useAnalytics.js";

import "../styles/profile.css";


// ==========================================
// ACCOUNT PROFILE PAGE
// ==========================================

export default function Profile() {

    const {
        getProfile,
        saveProfile,
        resetProfile
    } = useProfileStorage();

    const {
        getAnalytics
    } = useAnalytics();


    // ======================================
    // LOAD CURRENT ACCOUNT PROFILE
    // ======================================

    const [initial] = useState(() => {

        try {

            return {

                profile: getProfile(),

                error: ""
            };

        } catch {

            return {

                profile: {
                    ...DEFAULT_PROFILE,
                    preferredLanguages: []
                },

                error:
                    "Unable to read saved account profile."
            };
        }
    });


    // ======================================
    // COMPONENT STATE
    // ======================================

    const [profile, setProfile] = useState(
        initial.profile
    );

    const [message, setMessage] = useState("");

    const [error, setError] = useState(
        initial.error
    );

    const [stats, setStats] = useState(null);

    const [statsError, setStatsError] =
        useState("");


    // ======================================
    // ACCOUNT LEARNING STATISTICS
    // ======================================

    const refreshStatistics = useCallback(() => {

        try {

            setStats(getAnalytics());

            setStatsError("");

        } catch {

            setStats(null);

            setStatsError(
                "Learning statistics are currently unavailable."
            );
        }

    }, [getAnalytics]);


    useEffect(() => {

        refreshStatistics();

        window.addEventListener(
            "storage",
            refreshStatistics
        );

        return () => {

            window.removeEventListener(
                "storage",
                refreshStatistics
            );
        };

    }, [refreshStatistics]);


    // ======================================
    // UPDATE PROFILE FIELD
    // ======================================

    function updateField(field, value) {

        setProfile(previous => ({

            ...previous,

            [field]: value
        }));

        setMessage("");
    }


    // ======================================
    // SELECT PROGRAMMING SUBJECTS
    // ======================================

    function toggleLanguage(language) {

        setProfile(previous => ({

            ...previous,

            preferredLanguages:

                previous.preferredLanguages.includes(
                    language
                )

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


    // ======================================
    // SAVE ACCOUNT PROFILE
    // ======================================

    function handleSave(event) {

        event.preventDefault();

        setMessage("");

        try {

            const saved = saveProfile(profile);

            setProfile(saved);

            setError("");

            setMessage(
                "Account profile saved successfully."
            );

        } catch {

            setError(
                "Unable to save account profile."
            );
        }
    }


    // ======================================
    // RESET CURRENT ACCOUNT PROFILE
    // ======================================

    function handleReset() {

        if (!window.confirm(

            "Reset your current profile preferences? " +

            "Your notes, bookmarks and learning " +

            "progress will not be deleted."

        )) return;

        setMessage("");

        try {

            const reset = resetProfile();

            setProfile(reset);

            setError("");

            setMessage(
                "Account profile reset successfully."
            );

        } catch {

            setError(
                "Unable to reset account profile."
            );
        }
    }


    // ======================================
    // ACCOUNT STATISTICS CARDS
    // ======================================

    const statistics = [

        {
            label: "Completed Lessons",

            value: stats?.completedLessons ?? "N/A",

            icon: BookOpen
        },

        {
            label: "Completed Quizzes",

            value: stats?.quizAvailable

                ? stats.quiz.totalQuizzes

                : "N/A",

            icon: Trophy
        },

        {
            label: "Bookmarks",

            value: stats?.totalBookmarks ?? "N/A",

            icon: Bookmark
        },

        {
            label: "Personal Notes",

            value: stats?.totalNotes ?? "N/A",

            icon: NotebookPen
        }
    ];


    // ======================================
    // PROFILE USER INTERFACE
    // ======================================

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


            {/* SUCCESS MESSAGE */}

            {message && (

                <div
                    className="cb-profile-success"
                    role="status"
                >

                    <CheckCircle size={18} />

                    {message}

                </div>

            )}


            {/* ERROR MESSAGE */}

            {error && (

                <div
                    className="cb-profile-error"
                    role="alert"
                >

                    <AlertCircle size={18} />

                    {error}

                </div>

            )}


            {/* PROFILE HERO */}

            <section className="cb-profile-hero">

                <div
                    className="cb-profile-avatar"
                    style={{
                        backgroundColor:
                            profile.avatarColor
                    }}
                >

                    {getInitials(profile.name)}

                </div>

                <div>

                    <h2>

                        {profile.name || "Developer"}

                    </h2>

                    <p>

                        {profile.skillLevel} Developer

                    </p>

                    <span>

                        {profile.learningGoal ||

                            "Set your learning goal"}

                    </span>

                </div>

            </section>


            {/* LEARNING STATISTICS */}

            <div className="cb-profile-stats">

                {statistics.map(item => {

                    const Icon = item.icon;

                    return (

                        <article
                            className="cb-profile-stat"
                            key={item.label}
                        >

                            <Icon size={25} />

                            <strong>

                                {item.value}

                            </strong>

                            <span>

                                {item.label}

                            </span>

                        </article>

                    );
                })}

            </div>


            {statsError && (

                <p role="status">

                    {statsError}

                </p>

            )}


            {stats && !stats.quizAvailable && (

                <p className="cb-profile-privacy">

                    Quiz statistics will become available
                    after account-based quiz history
                    is connected.

                </p>

            )}


            {/* PROFILE SETTINGS FORM */}

            <form onSubmit={handleSave}>

                <div className="cb-profile-grid">


                    {/* PERSONAL INFORMATION */}

                    <section className="cb-profile-card">

                        <h2>

                            <User size={22} />

                            Personal Information

                        </h2>


                        {/* DISPLAY NAME */}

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


                        {/* ABOUT ME */}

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


                        {/* SKILL LEVEL */}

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


                        {/* AVATAR COLORS */}

                        <p>Avatar Color</p>

                        <div className="cb-avatar-colors">

                            {AVATAR_COLORS.map(color => (

                                <button
                                    type="button"
                                    key={color}
                                    aria-label={
                                        `Avatar color ${color}`
                                    }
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


                    {/* LEARNING PREFERENCES */}

                    <section className="cb-profile-card">

                        <h2>

                            <Target size={22} />

                            Learning Preferences

                        </h2>


                        {/* LEARNING GOAL */}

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


                        {/* DAILY STUDY TARGET */}

                        <label>

                            Daily Study Target

                            <select
                                value={profile.dailyTarget}
                                onChange={event =>

                                    updateField(

                                        "dailyTarget",

                                        Number(
                                            event.target.value
                                        )
                                    )
                                }
                            >

                                {[
                                    15,
                                    30,
                                    45,
                                    60,
                                    90,
                                    120

                                ].map(minutes => (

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

                                Daily goal:
                                {" "}{profile.dailyTarget}
                                {" "}minutes

                            </span>

                        </div>


                        {/* PREFERRED SUBJECTS */}

                        <p>

                            Preferred Programming Subjects

                        </p>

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

                                        toggleLanguage(
                                            subject.id
                                        )
                                    }
                                >

                                    {subject.name}

                                </button>

                            ))}

                        </div>

                    </section>

                </div>


                {/* PROFILE ACTION BUTTONS */}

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


            {/* PRIVACY INFORMATION */}

            <p className="cb-profile-privacy">

                Your profile is stored locally for the
                current workspace. Profile cloud
                synchronization is not enabled yet.

            </p>

        </div>
    );
}
