import {useCallback,useEffect,useMemo,useState} from "react";
import {
    Award,BookOpen,Calendar,CalendarCheck,CalendarRange,CheckCircle2,ClipboardList,
    ClipboardCheck,Code2,FolderCode,Layers,ListChecks,Sparkles,Target,Trophy
} from "lucide-react";
import {useAccountStorage} from "../context/StorageContext.jsx";
import {
    LEARNING_ACTIVITY_KEY,LEARNING_ACTIVITY_CHANGED,activityTypes,activityDay
} from "../services/learningActivityLedger.js";
import {reconcileLearningActivity,summarizeAchievements} from "../services/achievementService.js";
import "../styles/learning-achievements.css";

const icons={
    sparkle:Sparkles,"calendar-check":CalendarCheck,"list-check":ListChecks,cards:Layers,
    "book-open":BookOpen,code:Code2,"folder-code":FolderCode,clipboard:ClipboardList,
    "clipboard-check":ClipboardCheck,target:Target,layers:Layers,calendar:Calendar,"calendar-range":CalendarRange
};
const dateLabel=(date,options={month:"short",day:"numeric"})=>new Intl.DateTimeFormat(undefined,{...options,timeZone:"UTC"}).format(new Date(date+"T00:00:00Z"));

function Summary({stats}){
    return <div className="cb-la-summary">
        <div className="cb-la-level cb-la-panel">
            <div className="cb-la-level-icon"><Trophy size={32}/></div>
            <div className="cb-la-level-main">
                <div className="cb-la-level-heading"><div><span>Learning level</span><h2>Level {stats.level}</h2></div><strong>{stats.xp.toLocaleString()} XP</strong></div>
                <progress aria-label="Progress to next level" max={100} value={stats.levelProgress}/>
                <p>{stats.levelProgress} / 100 XP toward Level {stats.level+1}</p>
            </div>
        </div>
        <div className="cb-la-stats">
            <div className="cb-la-panel"><Award size={20}/><span>Badges earned</span><strong>{stats.earned}<small> / {stats.badges.length}</small></strong></div>
            <div className="cb-la-panel"><CalendarCheck size={20}/><span>Current streak</span><strong>{stats.currentStreak}<small> {stats.currentStreak===1?"day":"days"}</small></strong></div>
            <div className="cb-la-panel"><CalendarRange size={20}/><span>Longest streak</span><strong>{stats.longestStreak}<small> {stats.longestStreak===1?"day":"days"}</small></strong></div>
            <div className="cb-la-panel"><Calendar size={20}/><span>Active dates</span><strong>{stats.activeDays}</strong></div>
        </div>
    </div>;
}
function ActivityCalendar({days}){
    return <section className="cb-la-panel cb-la-calendar-panel">
        <div className="cb-la-section-heading"><h2>Last 14 Days</h2><div className="cb-la-legend"><span className="cb-la-indicator active"/> Activity <span className="cb-la-indicator"/> No recorded activity</div></div>
        <div className="cb-la-calendar" role="list" aria-label="Daily learning activity">
            {days.map(day=><div key={day.day} role="listitem" className={"cb-la-day "+(day.count?"active":"")} title={dateLabel(day.day,{weekday:"long",month:"long",day:"numeric"})+": "+day.count+" activity credits"}>
                <span>{dateLabel(day.day,{weekday:"short"})}</span><strong>{dateLabel(day.day,{day:"numeric"})}</strong>
                <small>{day.count} <span className="cb-la-day-unit">{day.count===1?"credit":"credits"}</span></small>
            </div>)}
        </div>
        <p className="cb-la-muted cb-la-small">A streak counts consecutive local dates with recorded activity, through today or yesterday. It is a record of practice, not a requirement to study every day.</p>
    </section>;
}
function ActivityBreakdown({stats}){
    const maxCount=Math.max(1,...Object.values(stats.counts));
    return <section className="cb-la-panel cb-la-breakdown">
        <h2>Activity Breakdown</h2>
        {Object.entries(activityTypes).map(([type,meta])=><div key={type} className="cb-la-breakdown-row">
            <div><strong>{meta.label}</strong><span>{stats.counts[type]} · {(stats.counts[type]*meta.xp).toLocaleString()} XP</span></div>
            <progress aria-label={meta.label+" activity count"} max={maxCount} value={stats.counts[type]}/>
            <small>+{meta.xp} XP per eligible {type==="flashcard"?"card per day":type==="program"?"saved entry":type==="task"?"completed task":"answered interview"}</small>
        </div>)}
    </section>;
}
function BadgeGrid({stats}){
    const [filter,setFilter]=useState("All badges");
    const items=stats.badges.filter(b=>filter==="All badges"||(filter==="Earned"?b.earned:!b.earned));
    return <section className="cb-la-badges">
        <div className="cb-la-section-heading"><div><h2>Achievements</h2><p>{stats.earned} of {stats.badges.length} earned</p></div>
            <label>Show<select value={filter} onChange={e=>setFilter(e.target.value)}>{["All badges","Earned","In progress"].map(s=><option key={s}>{s}</option>)}</select></label></div>
        <div className="cb-la-badge-grid">
            {items.map(badge=>{
                const Icon=icons[badge.icon]||Award;
                return <article key={badge.id} className={"cb-la-panel cb-la-badge "+(badge.earned?"earned":"")}>
                    <div className="cb-la-badge-top"><div className="cb-la-badge-icon"><Icon size={23}/></div>
                        <span className={"cb-la-status "+(badge.earned?"earned":"")}>{badge.earned?<><CheckCircle2 size={13}/> Earned</>:"In progress"}</span></div>
                    <h3>{badge.title}</h3><p>{badge.description}</p>
                    <div className="cb-la-badge-progress"><progress aria-label={badge.title+" progress"} max={badge.target} value={Math.min(badge.target,badge.value)}/><span>{Math.min(badge.target,badge.value)} / {badge.target}</span></div>
                </article>;
            })}
            {!items.length&&<div className="cb-la-panel cb-la-muted">No badges match this selection.</div>}
        </div>
    </section>;
}
function RecentActivity({stats}){
    const [filter,setFilter]=useState("all");
    const [limit,setLimit]=useState(30);
    const events=stats.recent.filter(e=>filter==="all"||e.type===filter);
    return <section className="cb-la-panel cb-la-recent">
        <div className="cb-la-section-heading"><div><h2>Recorded Activity</h2><p>{events.length} activity credits</p></div>
            <label>Activity<select value={filter} onChange={e=>{setFilter(e.target.value);setLimit(30);}}>
                <option value="all">All activities</option>{Object.entries(activityTypes).map(([type,meta])=><option key={type} value={type}>{meta.label}</option>)}
            </select></label></div>
        {events.slice(0,limit).map(e=><article key={JSON.stringify([e.type,e.id,e.day])} className="cb-la-event">
            <div><strong>{activityTypes[e.type].description}</strong><p>{dateLabel(e.day,{month:"short",day:"numeric",year:"numeric"})}{e.type==="interview"?" · Score "+e.score+"%":""}</p></div>
            <span>+{activityTypes[e.type].xp} XP</span>
        </article>)}
        {!events.length&&<p className="cb-la-muted">No recorded activities in this view yet.</p>}
        {events.length>limit&&<button onClick={()=>setLimit(n=>n+30)}>Show more ({events.length-limit} remaining)</button>}
    </section>;
}

export default function LearningAchievements({active=true}){
    const storage=useAccountStorage();
    return <AchievementsWorkspace key={storage.scope} storage={storage} active={active}/>;
}
function AchievementsWorkspace({storage,active}){
    const [ledger,setLedger]=useState(null);
    const [warnings,setWarnings]=useState([]);
    const [error,setError]=useState("");
    const [today,setToday]=useState(()=>activityDay());
    const refresh=useCallback(()=>{
        try{
            const result=reconcileLearningActivity(storage);
            setLedger(result.ledger);setWarnings(result.warnings);setError("");setToday(activityDay());
        }catch(e){setLedger(null);setError(e.message||"Could not load achievement history.");}
    },[storage]);
    useEffect(()=>{
        if(!active)return;
        refresh();
        const keys=[LEARNING_ACTIVITY_KEY,"codebook-playground-programs-v1","codebook-programming-flashcards-v1","codebook-interview-history-v1","codebook-study-planner-v1"].map(k=>storage.getKey(k));
        let pending=null;
        function schedule(){
            if(pending!==null)clearTimeout(pending);
            pending=setTimeout(()=>{pending=null;refresh();},100);
        }
        function changed(e){if(e.key===null||keys.includes(e.key))schedule();}
        function clock(){setToday(activityDay());}
        const timer=setInterval(clock,30000);
        window.addEventListener("storage",changed);
        window.addEventListener("focus",schedule);
        window.addEventListener(LEARNING_ACTIVITY_CHANGED,schedule);
        return()=>{
            if(pending!==null)clearTimeout(pending);
            clearInterval(timer);window.removeEventListener("storage",changed);window.removeEventListener("focus",schedule);
            window.removeEventListener(LEARNING_ACTIVITY_CHANGED,schedule);
        };
    },[active,storage,refresh]);
    const stats=useMemo(()=>ledger?summarizeAchievements(ledger,today):null,[ledger,today]);
    return <section className="cb-learning-achievements">
        <header className="cb-la-header"><div><h1>Achievements &amp; Learning Streaks</h1><p>See the progress you have made across your CodeBook practice tools.</p></div><button onClick={refresh}>Refresh Activity</button></header>
        {error&&<div className="cb-la-warning" role="alert">{error} Your programs, planner and other learning data are unchanged.</div>}
        {warnings.length>0&&ledger&&<div className="cb-la-warning" role="status"><strong>Some activity could not be recovered.</strong><ul>{warnings.map((message,i)=><li key={i}>{message}</li>)}</ul></div>}
        {!stats&&!error&&<p>Loading achievements...</p>}
        {stats&&<>
            <Summary stats={stats}/>
            <ActivityCalendar days={stats.days}/>
            <ActivityBreakdown stats={stats}/>
            <BadgeGrid stats={stats}/>
            <RecentActivity stats={stats}/>
        </>}
        <p className="cb-la-footnote">XP is a local learning indicator, not money or a grade. Each study task, saved program and answered interview earns credit once; each flashcard earns one credit per local date. Recorded achievements remain after source records are edited or removed. Older activity is recovered only from retained timestamps, so past streaks may be incomplete. Lesson progress and Test Lab runs are not included. No cloud synchronization or external reminders.</p>
    </section>;
}
