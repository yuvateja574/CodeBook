
import {
    useState,
    lazy,
    Suspense
} from "react";

import {
    BarChart3,
    LayoutDashboard
} from "lucide-react";

import "../styles/advanced-analytics.css";

const AdvancedAnalytics = lazy(
    () => import("./AdvancedAnalytics")
);

const ClassicAnalytics = lazy(
    () => import("./ClassicAnalytics")
);

export default function Analytics() {

    const [activeTab, setActiveTab] =
        useState("advanced");

    return (

        <div className="analytics-wrapper">

            <div className="aa-page-tabs">

                <button
                    className={
                        activeTab === "advanced"
                            ? "selected"
                            : ""
                    }
                    aria-pressed={activeTab === "advanced"}
                    onClick={() =>
                        setActiveTab("advanced")
                    }
                >

                    <BarChart3 size={16} />

                    {" "}Advanced Analytics

                </button>

                <button
                    className={
                        activeTab === "classic"
                            ? "selected"
                            : ""
                    }
                    aria-pressed={activeTab === "classic"}
                    onClick={() =>
                        setActiveTab("classic")
                    }
                >

                    <LayoutDashboard size={16} />

                    {" "}Classic Analytics

                </button>

            </div>

            <Suspense
                fallback={
                    <p>Loading learning analytics...</p>
                }
            >

                {activeTab === "advanced"

                    ? <AdvancedAnalytics />

                    : <ClassicAnalytics />
                }

            </Suspense>

        </div>
    );
}
