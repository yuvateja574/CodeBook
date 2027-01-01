import {useCallback,useEffect,useMemo,useState} from "react";
import {useAccountStorage} from "../context/StorageContext.jsx";
import {
    STUDY_PLANNER_KEY,plannerSubjects,plannerTaskTypes,MIN_PLANNER_DATE,MAX_PLANNER_DATE,
    localDateKey,isPlannerDate,addCalendarDays,formatPlannerDate,formatMinutes,readStudyPlanner,
    saveStudyTask,setStudyTaskDone,deleteStudyTask,saveWeeklyGoal,deleteWeeklyGoal,
    taskStatus,orderedTasks,plannerStats,weekSummary,overdueTasks
} from "../services/studyPlannerService.js";
import "../styles/personal-study-planner.css";

const views=[["schedule","Schedule"],["goals","Weekly Goals"],["all","All Tasks"]];
const taskFields=task=>({title:task.title,subject:task.subject,type:task.type,date:task.date,minutes:String(task.minutes),notes:task.notes});
const makeDraft=(date)=>({title:"",subject:"Python",type:"Lesson",date,minutes:"30",notes:""});

function SubjectOptions({includeAll=false,available=plannerSubjects}){
    return <>{includeAll&&<option>All subjects</option>}{available.map(s=><option key={s}>{s}</option>)}</>;
}
function WeekNavigation({summary,selectedDate,today,onDate,onMove}){
    return <div className="cb-sp-week-nav">
        <div className="cb-sp-week-heading">
            <h2>{formatPlannerDate(summary.days[0],{month:"short",day:"numeric",year:"numeric"})} – {formatPlannerDate(summary.days[6],{month:"short",day:"numeric",year:"numeric"})}</h2>
            <div className="cb-sp-actions">
                <button aria-label="Previous week" disabled={!isPlannerDate(addCalendarDays(selectedDate,-7))} onClick={()=>onMove(-7)}>‹ Prev</button>
                <button onClick={()=>onDate(today)}>Today</button>
                <button aria-label="Next week" disabled={!isPlannerDate(addCalendarDays(selectedDate,7))} onClick={()=>onMove(7)}>Next ›</button>
            </div>
        </div>
        <label className="cb-sp-date-picker">Go to date<input type="date" required min={MIN_PLANNER_DATE} max={MAX_PLANNER_DATE} value={selectedDate} onChange={e=>{if(isPlannerDate(e.target.value))onDate(e.target.value);}}/></label>
    </div>;
}

function WeekStats({summary}){
    const {total,completed,plannedMinutes,completedMinutes,percentage}=summary;
    return <>
        <div className="cb-sp-stats">
            <div><span>Planned tasks</span><strong>{total}</strong></div>
            <div><span>Completed tasks</span><strong>{completed}</strong></div>
            <div><span>Planned duration</span><strong>{formatMinutes(plannedMinutes)}</strong></div>
            <div><span>Completed estimates</span><strong>{formatMinutes(completedMinutes)}</strong></div>
        </div>
        <div className="cb-sp-week-progress">
            <div><span>Weekly task completion</span><strong>{percentage}%</strong></div>
            <progress aria-label="Weekly task completion" max={100} value={percentage}/>
        </div>
    </>;
}

function TaskCard({task,today,onEdit,onToggle,onRemove,withDate=false}){
    const status=taskStatus(task,today);
    return <article className={"cb-sp-task "+(status==="Completed"?"cb-sp-task-done":"")}>
        <div className="cb-sp-task-main">
            <label className="cb-sp-task-checkbox" title={status==="Completed"?"Mark as incomplete":"Mark as complete"}>
                <input type="checkbox" aria-label={(status==="Completed"?"Mark incomplete: ":"Mark complete: ")+task.title} checked={status==="Completed"} onChange={e=>onToggle(task,e.target.checked)}/>
            </label>
            <div className="cb-sp-task-text">
                <div className="cb-sp-task-meta"><span>{task.subject}</span><span>{task.type}</span><span>{formatMinutes(task.minutes)}</span>{withDate&&<span>{formatPlannerDate(task.date,{month:"short",day:"numeric",year:"numeric"})}</span>}</div>
                <h3>{task.title}</h3>
                {task.notes&&<p className="cb-sp-task-notes">{task.notes}</p>}
            </div>
            <span className={"cb-sp-status "+status.toLowerCase()}>{status}</span>
        </div>
        <div className="cb-sp-actions cb-sp-task-actions">
            <button onClick={()=>onEdit(task)}>Edit</button>
            <button className="cb-sp-delete" onClick={()=>onRemove(task)}>Delete</button>
        </div>
    </article>;
}

function TaskForm({form,editing,onChange,onSave,onCancel}){
    return <form className="cb-sp-panel cb-sp-form" onSubmit={onSave}>
        <div className="cb-sp-section-heading"><h2>{editing?"Edit Study Task":"New Study Task"}</h2></div>
        <label>Task title<input autoComplete="off" required maxLength={100} value={form.title} placeholder="e.g. Practice Python recursion" onChange={e=>onChange("title",e.target.value)}/></label>
        <div className="cb-sp-form-grid">
            <label>Subject<select value={form.subject} onChange={e=>onChange("subject",e.target.value)}><SubjectOptions/></select></label>
            <label>Activity<select value={form.type} onChange={e=>onChange("type",e.target.value)}>{plannerTaskTypes.map(type=><option key={type}>{type}</option>)}</select></label>
            <label>Scheduled date<input type="date" min={MIN_PLANNER_DATE} max={MAX_PLANNER_DATE} required value={form.date} onChange={e=>onChange("date",e.target.value)}/></label>
            <label>Estimated minutes<input type="number" min={5} max={240} step={1} required value={form.minutes} onChange={e=>onChange("minutes",e.target.value)}/></label>
        </div>
        <label>Notes (optional)<textarea maxLength={500} rows={3} value={form.notes} onChange={e=>onChange("notes",e.target.value)} placeholder="Topic, revision objective, or reminder for yourself"/></label>
        {editing&&editing.completedAt!==null&&<p className="cb-sp-muted">This task is complete. Changes to its date or duration also change the corresponding weekly estimates.</p>}
        <div className="cb-sp-actions"><button type="submit" className="cb-sp-primary">Save Task</button><button type="button" onClick={onCancel}>Cancel</button></div>
    </form>;
}

function GoalsPanel({summary,goalForm,goalEditing,onNew,onEdit,onDelete,onChange,onSave,onCancel,available}){
    return <div className="cb-sp-goals">
        <div className="cb-sp-section-heading"><div><h2>Weekly Subject Goals</h2><p>Set recurring weekly study targets in minutes. Each week has its own completion totals.</p></div><button className="cb-sp-primary" disabled={!available.length} onClick={onNew}>+ New Goal</button></div>
        {goalForm&&<form className="cb-sp-panel cb-sp-form" onSubmit={onSave}>
            <h3>{goalEditing?"Edit weekly goal":"Create weekly goal"}</h3>
            <div className="cb-sp-form-grid">
                <label>Subject<select disabled={Boolean(goalEditing)} value={goalForm.subject} onChange={e=>onChange("subject",e.target.value)}><SubjectOptions available={goalEditing?[goalEditing.subject]:available}/></select></label>
                <label>Weekly target (minutes)<input type="number" min={5} max={1440} step={1} required value={goalForm.minutes} onChange={e=>onChange("minutes",e.target.value)}/></label>
            </div>
            <div className="cb-sp-actions"><button type="submit" className="cb-sp-primary">Save Goal</button><button type="button" onClick={onCancel}>Cancel</button></div>
        </form>}
        {!summary.goals.length?<div className="cb-sp-panel"><h3>No weekly goals yet</h3><p>Choose a subject and a manageable target to track your progress.</p></div>:
        <div className="cb-sp-goal-grid">{summary.goals.map(goal=><article key={goal.subject} className="cb-sp-panel cb-sp-goal">
            <div className="cb-sp-section-heading"><h3>{goal.subject}</h3><span className={goal.percentage>=100?"cb-sp-goal-met":"cb-sp-muted"}>{goal.percentage>=100?"Goal reached":goal.percentage+"%"}</span></div>
            <p className="cb-sp-goal-amount"><strong>{formatMinutes(goal.completedMinutes)}</strong><span> / {formatMinutes(goal.minutes)}</span></p>
            <progress aria-label={goal.subject+" weekly goal progress"} max={100} value={Math.min(100,goal.percentage)}/>
            <div className="cb-sp-actions"><button onClick={()=>onEdit(goal)}>Edit Goal</button><button className="cb-sp-delete" onClick={()=>onDelete(goal)}>Delete Goal</button></div>
        </article>)}</div>}
        <p className="cb-sp-muted">Goal progress counts estimated minutes for completed tasks scheduled in the displayed week. It is not measured study time.</p>
    </div>;
}

export default function PersonalStudyPlanner({active=true}){
    const storage=useAccountStorage();
    return <PlannerWorkspace key={storage.scope} storage={storage} active={active}/>;
}

function PlannerWorkspace({storage,active}){
    const [data,setData]=useState(null);
    const [today,setToday]=useState(()=>localDateKey());
    const [selectedDate,setSelectedDate]=useState(()=>localDateKey());
    const [view,setView]=useState("schedule");
    const [error,setError]=useState("");
    const [notice,setNotice]=useState("");
    const [form,setForm]=useState(null);
    const [editing,setEditing]=useState(null);
    const [formDirty,setFormDirty]=useState(false);
    const [goalForm,setGoalForm]=useState(null);
    const [goalEditing,setGoalEditing]=useState(null);
    const [goalDirty,setGoalDirty]=useState(false);
    const [subjectFilter,setSubjectFilter]=useState("All subjects");
    const [statusFilter,setStatusFilter]=useState("All statuses");
    const [search,setSearch]=useState("");
    const [limit,setLimit]=useState(30);
    const refresh=useCallback(()=>{
        try{setData(readStudyPlanner(storage));setError("");}
        catch(e){setData(null);setError(e.message||"Unable to read study planner.");}
        setToday(localDateKey());
    },[storage]);
    useEffect(()=>{
        if(!active)return;
        refresh();
        const key=storage.getKey(STUDY_PLANNER_KEY);
        const changed=e=>{if(e.key===key||e.key===null)refresh();};
        const clock=()=>setToday(localDateKey());
        const timer=setInterval(clock,30000);
        window.addEventListener("storage",changed);window.addEventListener("focus",clock);
        return()=>{clearInterval(timer);window.removeEventListener("storage",changed);window.removeEventListener("focus",clock);};
    },[active,storage,refresh]);

    const summary=useMemo(()=>data?weekSummary(data,selectedDate):null,[data,selectedDate]);
    const dayTasks=useMemo(()=>data?orderedTasks(data.tasks.filter(t=>t.date===selectedDate)):[],[data,selectedDate]);
    const dayStats=useMemo(()=>plannerStats(dayTasks),[dayTasks]);
    const overdue=useMemo(()=>data?overdueTasks(data,today):[],[data,today]);
    const filteredTasks=useMemo(()=>{
        if(!data)return [];
        const q=search.trim().toLowerCase();
        return orderedTasks(data.tasks.filter(t=>
            (subjectFilter==="All subjects"||t.subject===subjectFilter)&&
            (statusFilter==="All statuses"||taskStatus(t,today)===statusFilter)&&
            (!q||[t.title,t.notes,t.subject,t.type].some(text=>text.toLowerCase().includes(q)))
        ));
    },[data,search,subjectFilter,statusFilter,today]);
    const availableGoals=useMemo(()=>data?plannerSubjects.filter(s=>!data.goals.some(g=>g.subject===s)):[],[data]);

    function discardTaskForm(){
        if(formDirty&&!window.confirm("Discard unsaved changes to this task?"))return false;
        setForm(null);setEditing(null);setFormDirty(false);return true;
    }
    function discardGoalForm(){
        if(goalDirty&&!window.confirm("Discard unsaved changes to this goal?"))return false;
        setGoalForm(null);setGoalEditing(null);setGoalDirty(false);return true;
    }
    function changeView(next){
        if(next===view)return true;
        // Both kinds of form cannot normally be open together, but keep guards explicit.
        if(!discardTaskForm()||!discardGoalForm())return false;
        setView(next);setNotice("");return true;
    }
    function newTask(){
        if(view==="goals"&&!changeView("schedule"))return;
        if(!discardTaskForm())return;
        setForm(makeDraft(selectedDate));setEditing(null);setFormDirty(false);setNotice("");setError("");
    }
    function editTask(task){
        if(!discardTaskForm())return;
        setEditing(task);setForm(taskFields(task));setFormDirty(false);setNotice("");setError("");
        // The form is above the list; take the user to its first input without
        // relying on a hard-coded outer scrolling container.
        requestAnimationFrame(()=>document.querySelector(".cb-study-planner .cb-sp-form input")?.focus());
    }
    function changeTask(key,value){setForm(f=>({...f,[key]:value}));setFormDirty(true);}
    function saveTask(event){
        event.preventDefault();
        try{
            const next=saveStudyTask(storage,{...form,minutes:Number(form.minutes)},editing);
            setData(next);setSelectedDate(form.date);setForm(null);setEditing(null);setFormDirty(false);
            setView("schedule");setError("");setNotice(editing?"Study task updated.":"Study task added.");
        }catch(e){setError(e.message);}
    }
    function toggleTask(task,done){
        try{setData(setStudyTaskDone(storage,task,done));setError("");setNotice(done?"Task marked complete.":"Task marked incomplete.");}
        catch(e){setError(e.message);}
    }
    function removeTask(task){
        if(!window.confirm("Delete this study task?"))return;
        try{
            const next=deleteStudyTask(storage,task);
            setData(next);setError("");setNotice("Study task deleted.");
            if(editing?.id===task.id){setForm(null);setEditing(null);setFormDirty(false);}
        }catch(e){setError(e.message);}
    }
    function startGoal(goal=null){
        if(!discardGoalForm())return;
        if(!goal&&!availableGoals.length)return;
        setGoalEditing(goal);setGoalForm({subject:goal?.subject??availableGoals[0],minutes:String(goal?.minutes??60)});
        setGoalDirty(false);setNotice("");setError("");
    }
    function changeGoal(key,value){setGoalForm(f=>({...f,[key]:value}));setGoalDirty(true);}
    function saveGoal(event){
        event.preventDefault();
        try{
            setData(saveWeeklyGoal(storage,goalForm.subject,Number(goalForm.minutes),goalEditing));
            setGoalForm(null);setGoalEditing(null);setGoalDirty(false);setError("");setNotice("Weekly goal saved.");
        }catch(e){setError(e.message);}
    }
    function removeGoal(goal){
        if(!window.confirm("Delete this weekly target? Your study tasks will be kept."))return;
        try{
            setData(deleteWeeklyGoal(storage,goal));setError("");setNotice("Weekly goal deleted.");
            if(goalEditing?.subject===goal.subject){setGoalForm(null);setGoalEditing(null);setGoalDirty(false);}
        }catch(e){setError(e.message);}
    }
    function moveWeek(days){
        const next=addCalendarDays(selectedDate,days);
        if(isPlannerDate(next))setSelectedDate(next);
    }
    function seeOverdue(){
        if(changeView("all")){setSearch("");setSubjectFilter("All subjects");setStatusFilter("Overdue");setLimit(30);}
    }
    const taskProps={today,onEdit:editTask,onToggle:toggleTask,onRemove:removeTask};

    return <section className="cb-study-planner">
        <header className="cb-sp-header"><div><h1>Personal Study Planner</h1><p>Make a study plan that fits your schedule and track what you complete.</p></div>
            <button className="cb-sp-primary" disabled={!data} onClick={newTask}>+ Add Study Task</button></header>
        <nav className="cb-sp-tabs" aria-label="Planner views">{views.map(([id,label])=><button key={id} aria-pressed={view===id} onClick={()=>changeView(id)}>{label}</button>)}</nav>
        {notice&&<p className="cb-sp-notice" role="status">{notice}</p>}
        {error&&<div className="cb-sp-error" role="alert"><p>{error}</p><button onClick={refresh}>Reload Planner</button></div>}
        {!data&&!error&&<p>Loading planner...</p>}
        {data&&<>
            {form&&<TaskForm form={form} editing={editing} onChange={changeTask} onSave={saveTask} onCancel={discardTaskForm}/>}
            {(view==="schedule"||view==="goals")&&<WeekNavigation summary={summary} selectedDate={selectedDate} today={today} onDate={setSelectedDate} onMove={moveWeek}/>}
            {view==="schedule"&&<>
                <WeekStats summary={summary}/>
                <div className="cb-sp-calendar" aria-label="Week schedule">
                    {summary.daily.map(day=><button key={day.date} type="button" disabled={!isPlannerDate(day.date)}
                        aria-pressed={day.date===selectedDate}
                        aria-label={formatPlannerDate(day.date,{weekday:"long",month:"long",day:"numeric"})+", "+day.completed+" of "+day.total+" completed"}
                        className={(day.date===selectedDate?"selected ":"")+(day.date===today?"today":"")} onClick={()=>setSelectedDate(day.date)}>
                        <span className="cb-sp-dayname">{formatPlannerDate(day.date,{weekday:"short"})}</span>
                        <strong>{formatPlannerDate(day.date,{day:"numeric"})}</strong>
                        <span className="cb-sp-day-count">{day.completed}/{day.total} tasks</span>
                        <span className="cb-sp-day-minutes">{formatMinutes(day.plannedMinutes)}</span>
                        <progress aria-label="Day completion" max={Math.max(day.total,1)} value={day.completed}/>
                    </button>)}
                </div>
                {overdue.length>0&&<div className="cb-sp-overdue"><div><strong>{overdue.length} overdue {overdue.length===1?"task":"tasks"}</strong><p>Review or reschedule unfinished tasks when it suits you.</p></div><button onClick={seeOverdue}>View Overdue</button></div>}
                <div className="cb-sp-section-heading"><div><h2>{formatPlannerDate(selectedDate,{weekday:"long",month:"long",day:"numeric"})}{selectedDate===today?" · Today":""}</h2><p>{dayStats.completed} of {dayStats.total} completed · {formatMinutes(dayStats.plannedMinutes)} planned</p></div><button onClick={newTask}>+ Add Task</button></div>
                <div className="cb-sp-task-list">
                    {dayTasks.map(task=><TaskCard key={task.id} task={task} {...taskProps}/>)}
                    {!dayTasks.length&&<div className="cb-sp-panel cb-sp-empty"><h3>No tasks scheduled</h3><p>Add a lesson, practice session or revision task for this day.</p><button className="cb-sp-primary" onClick={newTask}>Create Task</button></div>}
                </div>
            </>}
            {view==="goals"&&<GoalsPanel summary={summary} available={availableGoals} goalForm={goalForm} goalEditing={goalEditing}
                onNew={()=>startGoal()} onEdit={startGoal} onDelete={removeGoal} onChange={changeGoal} onSave={saveGoal} onCancel={discardGoalForm}/>}
            {view==="all"&&<>
                <div className="cb-sp-filters">
                    <label>Search tasks<input type="search" value={search} onChange={e=>{setSearch(e.target.value);setLimit(30);}} placeholder="Find a study task"/></label>
                    <label>Subject<select value={subjectFilter} onChange={e=>{setSubjectFilter(e.target.value);setLimit(30);}}><SubjectOptions includeAll/></select></label>
                    <label>Status<select value={statusFilter} onChange={e=>{setStatusFilter(e.target.value);setLimit(30);}}>{["All statuses","Pending","Overdue","Completed"].map(s=><option key={s}>{s}</option>)}</select></label>
                </div>
                <p className="cb-sp-muted">{filteredTasks.length} matching tasks</p>
                <div className="cb-sp-task-list">{filteredTasks.slice(0,limit).map(task=><TaskCard key={task.id} task={task} withDate {...taskProps}/>)}
                    {!filteredTasks.length&&<div className="cb-sp-panel cb-sp-empty">No tasks match these filters.</div>}
                    {filteredTasks.length>limit&&<button onClick={()=>setLimit(n=>n+30)}>Show more tasks ({filteredTasks.length-limit} remaining)</button>}
                </div>
            </>}
        </>}
        <p className="cb-sp-footnote">Tasks and goals are saved locally in your current CodeBook workspace. Completed estimates are based on scheduled tasks, not measured time. No automatic cloud sync or external reminders.</p>
    </section>;
}
