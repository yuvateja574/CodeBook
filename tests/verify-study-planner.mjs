import assert from "node:assert/strict";
import {
    STUDY_PLANNER_KEY,plannerSubjects,plannerTaskTypes,localDateKey,isPlannerDate,addCalendarDays,weekDays,formatMinutes,
    readStudyPlanner,saveStudyTask,setStudyTaskDone,deleteStudyTask,saveWeeklyGoal,deleteWeeklyGoal,
    taskStatus,orderedTasks,plannerStats,weekSummary,overdueTasks
} from "../src/services/studyPlannerService.js";

const dataMap=new Map();
const mockStorage=scope=>({
    getJSON(key,fallback){const value=dataMap.get(scope+key);return value===undefined?fallback:JSON.parse(value);},
    setJSON(key,value){dataMap.set(scope+key,JSON.stringify(value));}
});
const a=mockStorage("a:");
const b=mockStorage("b:");
const now=1_800_000_000_000;
const base={title:"Practice recursion",subject:"Python",type:"Coding Practice",date:"2027-01-01",minutes:30,notes:"Try base cases."};
assert.equal(plannerSubjects.length,13);
assert.equal(plannerTaskTypes.length,7);
assert.equal(localDateKey(new Date(2027,0,1,23,59)),"2027-01-01");
assert.equal(localDateKey(new Date(2027,0,2,0,1)),"2027-01-02");
assert.equal(isPlannerDate("2028-02-29"),true);
assert.equal(isPlannerDate("2027-02-29"),false);
assert.equal(isPlannerDate("2027-04-31"),false);
assert.equal(isPlannerDate("2027-1-01"),false);
assert.equal(isPlannerDate("1899-12-31"),false);
assert.equal(isPlannerDate("2200-01-01"),false);
assert.equal(addCalendarDays("2028-02-28",1),"2028-02-29");
assert.equal(addCalendarDays("2028-02-29",1),"2028-03-01");
assert.equal(addCalendarDays("2027-12-31",1),"2028-01-01");
assert.equal(addCalendarDays("2027-03-14",1),"2027-03-15");
assert.equal(addCalendarDays("2027-11-07",1),"2027-11-08");
assert.throws(()=>addCalendarDays("2027-02-30",1));
assert.deepEqual(weekDays("2027-01-01"),["2026-12-28","2026-12-29","2026-12-30","2026-12-31","2027-01-01","2027-01-02","2027-01-03"]);
assert.deepEqual(weekDays("2027-01-03"),weekDays("2027-01-01"));
assert.equal(weekDays("2027-01-04")[0],"2027-01-04");
assert.equal(formatMinutes(75),"1h 15m");
assert.equal(formatMinutes(0),"0m");
assert.equal(formatMinutes(120),"2h");
assert.deepEqual(readStudyPlanner(a),{version:1,tasks:[],goals:[]});
for(const invalid of [{title:" "},{date:"2027-02-31"},{minutes:0},{minutes:241},{minutes:2.5},{subject:"unknown"},{type:"unknown"},{notes:"a".repeat(501)}]){
    assert.throws(()=>saveStudyTask(a,{...base,...invalid},null,now));
}
let state=saveStudyTask(a,base,null,now);
let task=state.tasks[0];
assert.equal(task.title,base.title);
assert.equal(task.completedAt,null);
assert.equal(task.version,1);
assert.equal(taskStatus(task,"2027-01-01"),"Pending");
assert.equal(taskStatus(task,"2027-01-02"),"Overdue");
state=setStudyTaskDone(a,task,true,now+1);
task=state.tasks[0];
assert.equal(task.completedAt,now+1);
assert.equal(taskStatus(task,"2027-01-02"),"Completed");
assert.equal(state.tasks[0].version,2);
assert.equal(setStudyTaskDone(a,task,true,now+2).tasks[0].version,2);
assert.throws(()=>setStudyTaskDone(a,{...task,version:1},false));
state=saveStudyTask(a,{...base,date:"2027-01-02",minutes:45},task,now+3);
task=state.tasks[0];
assert.equal(task.completedAt,now+1);
assert.equal(task.minutes,45);
assert.equal(task.date,"2027-01-02");
assert.equal(task.version,3);
state=saveStudyTask(a,{...base,title:"Read CSS",subject:"CSS",type:"Lesson",date:"2026-12-31",minutes:20},null,now+4);
state=saveStudyTask(a,{...base,title:"SQL joins",subject:"SQL",date:"2027-01-04",minutes:60},null,now+5);
state=saveWeeklyGoal(a,"Python",60);
state=saveWeeklyGoal(a,"CSS",30);
assert.throws(()=>saveWeeklyGoal(a,"Python",100));
assert.throws(()=>saveWeeklyGoal(a,"General",4));
assert.throws(()=>saveWeeklyGoal(a,"Python",1441,state.goals[0]));
const week=weekSummary(state,"2027-01-01");
assert.equal(week.total,2);
assert.equal(week.completed,1);
assert.equal(week.pending,1);
assert.equal(week.plannedMinutes,65);
assert.equal(week.completedMinutes,45);
assert.equal(week.percentage,50);
assert.equal(week.goals.find(g=>g.subject==="Python").percentage,75);
assert.equal(week.goals.find(g=>g.subject==="CSS").percentage,0);
assert.equal(week.daily.find(d=>d.date==="2027-01-02").completedMinutes,45);
assert.equal(weekSummary(state,"2027-01-04").plannedMinutes,60);
assert.equal(weekSummary(state,"2027-01-04").goals.find(g=>g.subject==="Python").completedMinutes,0);
assert.deepEqual(overdueTasks(state,"2027-01-03").map(t=>t.title),["Read CSS"]);
assert.deepEqual(orderedTasks(state.tasks).map(t=>t.title),["Read CSS",base.title,"SQL joins"]);
assert.deepEqual(readStudyPlanner(b),{version:1,tasks:[],goals:[]});
assert.deepEqual(readStudyPlanner(a),state);
const staleGoal=state.goals.find(g=>g.subject==="Python");
state=saveWeeklyGoal(a,"Python",90,staleGoal);
assert.equal(weekSummary(state,"2027-01-01").goals.find(g=>g.subject==="Python").percentage,50);
assert.throws(()=>deleteWeeklyGoal(a,staleGoal));
state=deleteWeeklyGoal(a,state.goals.find(g=>g.subject==="Python"));
assert.equal(state.tasks.length,3);
state=setStudyTaskDone(a,task,false,now+6);
task=state.tasks.find(t=>t.id===task.id);
assert.equal(task.completedAt,null);
assert.equal(plannerStats(state.tasks).completed,0);
assert.throws(()=>deleteStudyTask(a,{...task,version:task.version-1}));
state=deleteStudyTask(a,task);
assert.equal(state.tasks.length,2);
assert.equal(weekSummary(state,"2027-01-01").plannedMinutes,20);
assert.equal(plannerStats([]).percentage,0);
a.setJSON(STUDY_PLANNER_KEY,{version:2,tasks:[],goals:[]});
const prior=dataMap.get("a:"+STUDY_PLANNER_KEY);
assert.throws(()=>readStudyPlanner(a));
assert.throws(()=>saveStudyTask(a,base));
assert.throws(()=>saveWeeklyGoal(a,"Git",30));
assert.equal(dataMap.get("a:"+STUDY_PLANNER_KEY),prior);
console.log("PASS: calendar dates, leap years, week boundaries, task CRUD, completion/undo, overdue detection, weekly totals, goal CRUD, persistence, account isolation, stale changes and corrupt-data protection.");
