import { makeLearningEvent, tryRecordLearningActivities } from "./learningActivityLedger.js";
// Local, account-scoped scheduling. Calendar dates are civil dates, not UTC instants.
// Completed minutes represent estimates of tasks marked complete, not measured time.
export const STUDY_PLANNER_KEY = "codebook-study-planner-v1";
export const plannerSubjects = Object.freeze(["Python","C","C++","Java","HTML","CSS","JavaScript","React","SQL","DSA","AI & ML","Git","General"]);
export const plannerTaskTypes = Object.freeze(["Lesson","Coding Practice","Revision","Flashcards","Interview Practice","Project","Other"]);
export const MIN_PLANNER_DATE="1900-01-01", MAX_PLANNER_DATE="2199-12-31";
const MAX_TASKS=1000;
const MAX_TASK_MINUTES=240;
const MAX_GOAL_MINUTES=1440;
const DAY_MS=86400000;
const emptyState=()=>({version:1,tasks:[],goals:[]});

function calendarDate(key){
    if(typeof key!=="string"||!/^\d{4}-\d{2}-\d{2}$/.test(key))throw new Error("Enter a valid calendar date.");
    const [year,month,day]=key.split("-").map(Number);
    // Avoid JavaScript's special handling of years 0–99 with Date.UTC.
    const date=new Date(0);
    date.setUTCFullYear(year,month-1,day);
    date.setUTCHours(0,0,0,0);
    if(year<1||date.getUTCFullYear()!==year||date.getUTCMonth()!==month-1||date.getUTCDate()!==day)throw new Error("Enter a valid calendar date.");
    return date;
}
function utcKey(date){
    return [String(date.getUTCFullYear()).padStart(4,"0"),String(date.getUTCMonth()+1).padStart(2,"0"),String(date.getUTCDate()).padStart(2,"0")].join("-");
}
export function isPlannerDate(key){
    try{calendarDate(key);return key>=MIN_PLANNER_DATE&&key<=MAX_PLANNER_DATE;}catch{return false;}
}
export function localDateKey(date=new Date()){
    if(!(date instanceof Date)||!Number.isFinite(date.getTime()))throw new Error("Invalid local date.");
    return [String(date.getFullYear()).padStart(4,"0"),String(date.getMonth()+1).padStart(2,"0"),String(date.getDate()).padStart(2,"0")].join("-");
}
export function addCalendarDays(key,days){
    if(!Number.isInteger(days)||Math.abs(days)>36600)throw new Error("Invalid day offset.");
    const date=calendarDate(key);
    return utcKey(new Date(date.getTime()+days*DAY_MS));
}
export function weekDays(key){
    const date=calendarDate(key);
    const monday=addCalendarDays(key,-((date.getUTCDay()+6)%7));
    return Array.from({length:7},(_,index)=>addCalendarDays(monday,index));
}
export function formatPlannerDate(key,options={month:"short",day:"numeric"}){
    return new Intl.DateTimeFormat(undefined,{...options,timeZone:"UTC"}).format(calendarDate(key));
}
export function formatMinutes(minutes){
    const h=Math.floor(minutes/60),m=minutes%60;
    return h?(h+"h"+(m?" "+m+"m":"")):m+"m";
}
function validateText(value,min,max,label){
    if(typeof value!=="string"||value.trim().length<min||value.length>max)throw new Error(label+" must contain "+min+"–"+max+" characters.");
    return value.trim();
}
function validateFields(fields){
    if(!fields||!plannerSubjects.includes(fields.subject))throw new Error("Choose a valid subject.");
    if(!plannerTaskTypes.includes(fields.type))throw new Error("Choose a valid activity type.");
    if(!isPlannerDate(fields.date))throw new Error("Choose a valid date between 1900 and 2199.");
    if(!Number.isInteger(fields.minutes)||fields.minutes<5||fields.minutes>MAX_TASK_MINUTES)throw new Error("Estimate between 5 and 240 minutes.");
    return {
        title:validateText(fields.title,1,100,"Task title"),
        subject:fields.subject,type:fields.type,date:fields.date,minutes:fields.minutes,
        notes:validateText(fields.notes??"",0,500,"Notes")
    };
}
function validTime(value){return Number.isFinite(value)&&value>=0;}
function validRevision(value){return Number.isSafeInteger(value)&&value>=1;}
function validateGoal(subject,minutes){
    if(!plannerSubjects.includes(subject))throw new Error("Choose a valid goal subject.");
    if(!Number.isInteger(minutes)||minutes<5||minutes>MAX_GOAL_MINUTES)throw new Error("Weekly target must be 5–1440 minutes.");
}
function validNow(now){if(!validTime(now))throw new Error("Invalid timestamp.");}
export function readStudyPlanner(storage){
    const state=storage.getJSON(STUDY_PLANNER_KEY,emptyState());
    if(!state||state.version!==1||!Array.isArray(state.tasks)||state.tasks.length>MAX_TASKS||
        !Array.isArray(state.goals)||state.goals.length>plannerSubjects.length)throw new Error("Invalid planner data. Existing data was not changed.");
    const ids=new Set(),goalSubjects=new Set();
    for(const task of state.tasks){
        if(!task||typeof task.id!=="string"||!/^study-[A-Za-z0-9-]{8,80}$/.test(task.id)||ids.has(task.id)||
            typeof task.notes!=="string"||!validRevision(task.version)||!validTime(task.createdAt)||!validTime(task.updatedAt)||
            (task.completedAt!==null&&!validTime(task.completedAt)))throw new Error("Invalid saved task. Existing data was not changed.");
        validateFields(task);ids.add(task.id);
    }
    for(const goal of state.goals){
        if(!goal||goalSubjects.has(goal.subject)||!validRevision(goal.version))throw new Error("Invalid weekly goal. Existing data was not changed.");
        validateGoal(goal.subject,goal.minutes);goalSubjects.add(goal.subject);
    }
    return state;
}
function persist(storage,state){storage.setJSON(STUDY_PLANNER_KEY,state);return state;}
function findTask(state,existing){
    const task=state.tasks.find(t=>t.id===existing?.id);
    if(!task||task.version!==existing?.version)throw new Error("This task changed or was deleted. Reload the planner before editing.");
    return task;
}
function newId(){
    const id=globalThis.crypto?.randomUUID?.()||Array.from(globalThis.crypto.getRandomValues(new Uint32Array(4)),n=>n.toString(16)).join("-");
    return "study-"+id;
}
export function saveStudyTask(storage,fields,existing=null,now=Date.now()){
    validNow(now);
    const content=validateFields(fields),state=readStudyPlanner(storage);
    if(existing){
        const current=findTask(state,existing);
        const task={...current,...content,version:current.version+1,updatedAt:now};
        return persist(storage,{...state,tasks:state.tasks.map(t=>t.id===task.id?task:t)});
    }
    if(state.tasks.length>=MAX_TASKS)throw new Error("You can save up to 1,000 tasks. Delete an unused task to add another.");
    const task={...content,id:newId(),version:1,createdAt:now,updatedAt:now,completedAt:null};
    return persist(storage,{...state,tasks:[...state.tasks,task]});
}
export function setStudyTaskDone(storage,existing,done,now=Date.now()){
    validNow(now);
    if(typeof done!=="boolean")throw new Error("Invalid task status.");
    const state=readStudyPlanner(storage),current=findTask(state,existing);
    if((current.completedAt!==null)===done)return state;
    const task={...current,completedAt:done?now:null,updatedAt:now,version:current.version+1};
    const saved=persist(storage,{...state,tasks:state.tasks.map(t=>t.id===task.id?task:t)});
    if(done)tryRecordLearningActivities(storage,()=>[makeLearningEvent("task",task.id,task.completedAt)]);
    return saved;
}
export function deleteStudyTask(storage,existing){
    const state=readStudyPlanner(storage),current=findTask(state,existing);
    return persist(storage,{...state,tasks:state.tasks.filter(t=>t.id!==current.id)});
}
export function saveWeeklyGoal(storage,subject,minutes,expected=null){
    validateGoal(subject,minutes);
    const state=readStudyPlanner(storage),current=state.goals.find(g=>g.subject===subject);
    if(expected===null&&current)throw new Error("A goal already exists for this subject. Edit that goal instead.");
    if(expected!==null&&(!current||expected.subject!==subject||expected.version!==current.version))throw new Error("This goal changed. Reload and edit it again.");
    const goal={subject,minutes,version:(current?.version??0)+1};
    return persist(storage,{...state,goals:current?state.goals.map(g=>g.subject===subject?goal:g):[...state.goals,goal]});
}
export function deleteWeeklyGoal(storage,existing){
    const state=readStudyPlanner(storage),current=state.goals.find(g=>g.subject===existing?.subject);
    if(!current||current.version!==existing?.version)throw new Error("This goal changed or was deleted. Reload first.");
    return persist(storage,{...state,goals:state.goals.filter(g=>g.subject!==current.subject)});
}
export function taskStatus(task,today){
    return task.completedAt!==null?"Completed":task.date<today?"Overdue":"Pending";
}
export function orderedTasks(tasks){
    return tasks.slice().sort((a,b)=>a.date.localeCompare(b.date)||
        Number(a.completedAt!==null)-Number(b.completedAt!==null)||a.createdAt-b.createdAt||a.id.localeCompare(b.id));
}
export function plannerStats(tasks){
    const completed=tasks.filter(t=>t.completedAt!==null);
    return {
        total:tasks.length,completed:completed.length,pending:tasks.length-completed.length,
        plannedMinutes:tasks.reduce((sum,t)=>sum+t.minutes,0),
        completedMinutes:completed.reduce((sum,t)=>sum+t.minutes,0),
        percentage:tasks.length?Math.round(completed.length/tasks.length*100):0
    };
}
export function weekSummary(state,key){
    const days=weekDays(key);
    const tasks=state.tasks.filter(t=>t.date>=days[0]&&t.date<=days[6]);
    const daily=days.map(date=>({date,...plannerStats(tasks.filter(t=>t.date===date))}));
    const goals=state.goals.map(goal=>{
        const minutes=plannerStats(tasks.filter(t=>t.subject===goal.subject)).completedMinutes;
        return {...goal,completedMinutes:minutes,percentage:Math.round(minutes/goal.minutes*100)};
    });
    return {days,tasks,daily,goals,...plannerStats(tasks)};
}
export function overdueTasks(state,today){
    if(!isPlannerDate(today))throw new Error("Invalid current date.");
    return orderedTasks(state.tasks.filter(t=>taskStatus(t,today)==="Overdue"));
}
