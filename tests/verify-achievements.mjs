import assert from "node:assert/strict";
import {
    LEARNING_ACTIVITY_KEY,MAX_LEARNING_EVENTS,activityDay,activityDayNumber,dayFromNumber,
    makeLearningEvent,readLearningActivity,recordLearningActivities
} from "../src/services/learningActivityLedger.js";
import {summarizeAchievements,reconcileLearningActivity} from "../src/services/achievementService.js";
import {saveProgram,getSavedPrograms,deleteSavedProgram,previewProgramImport,commitProgramImport} from "../src/services/savedProgramsService.js";
import {readFlashcards,getCards,recordReview} from "../src/services/flashcardService.js";
import {createInterview,finishInterview,questionById,saveInterviewResult,deleteInterviewResult} from "../src/services/interviewService.js";
import {saveStudyTask,setStudyTaskDone,deleteStudyTask,readStudyPlanner} from "../src/services/studyPlannerService.js";

const map=new Map();
function storage(scope,failKey=null){
    return {
        getJSON(key,fallback){const v=map.get(scope+key);return v===undefined?fallback:JSON.parse(v);},
        setJSON(key,value){if(key===failKey)throw new Error("Simulated storage failure.");map.set(scope+key,JSON.stringify(value));}
    };
}
const stamp=(day)=>new Date(2027,0,day,12).getTime();
const a=storage("a:"),b=storage("b:");
assert.equal(activityDay(stamp(1)),"2027-01-01");
assert.equal(dayFromNumber(activityDayNumber("2028-02-28")+1),"2028-02-29");
assert.throws(()=>activityDayNumber("2027-02-29"));
assert.throws(()=>makeLearningEvent("invalid","x",stamp(1)));
assert.throws(()=>makeLearningEvent("interview","x",stamp(1),{score:101,questionCount:3}));
const events=[
    makeLearningEvent("task","task-a",stamp(1)),
    makeLearningEvent("program","program-a",stamp(2)),
    makeLearningEvent("flashcard","card-a",stamp(3)),
    makeLearningEvent("flashcard","card-a",stamp(4)),
    makeLearningEvent("interview","interview-a",stamp(5),{score:80,questionCount:5}),
    makeLearningEvent("task","task-b",stamp(6)),
    makeLearningEvent("flashcard","card-b",stamp(7))
];
let ledger=recordLearningActivities(a,events);
assert.equal(ledger.events.length,7);
assert.equal(recordLearningActivities(a,events).events.length,7);
assert.equal(recordLearningActivities(a,[makeLearningEvent("task","task-a",stamp(8))]).events.length,7);
ledger=recordLearningActivities(a,[makeLearningEvent("flashcard","card-a",stamp(4)+1000)]);
assert.equal(ledger.events.length,7);
assert.equal(ledger.events.find(e=>e.type==="flashcard"&&e.day==="2027-01-04").at,stamp(4)+1000);
ledger=recordLearningActivities(a,[{...makeLearningEvent("flashcard","card-a",stamp(4)+1000),day:"2027-01-05"}]);
assert.equal(ledger.events.length,7,"Same timestamp must not credit twice after a timezone change");
let summary=summarizeAchievements(ledger,"2027-01-07");
assert.equal(summary.xp,110);
assert.equal(summary.level,2);
assert.equal(summary.levelProgress,10);
assert.equal(summary.currentStreak,7);
assert.equal(summary.longestStreak,7);
assert.equal(summary.activeDays,7);
assert.equal(summary.days.length,14);
assert.equal(summary.badges.length,14);
assert.equal(summary.badges.find(b=>b.id==="streak-7").earned,true);
assert.equal(summary.badges.find(b=>b.id==="variety").earned,true);
assert.equal(summary.badges.find(b=>b.id==="interview-score").earned,true);
assert.equal(summary.badges.find(b=>b.id==="card-10").value,2);
assert.equal(summarizeAchievements(ledger,"2027-01-08").currentStreak,7);
assert.equal(summarizeAchievements(ledger,"2027-01-09").currentStreak,0);
assert.equal(summarizeAchievements(ledger,"2027-01-09").longestStreak,7);
assert.equal(summarizeAchievements(ledger,"2027-01-01").xp,25);
assert.equal(summarizeAchievements(readLearningActivity(b),"2027-01-07").xp,0);
assert.equal(summarizeAchievements(readLearningActivity(b),"2027-01-07").level,1);

// Core services record eligible actions, but do not grant credits for edits,
// repeated checks, failed writes, or completely unanswered interviews.
const taskFields={title:"Study loops",subject:"Python",type:"Lesson",date:"2027-01-01",minutes:30,notes:"private note"};
const sourceStorage=storage("source:");
let taskState=saveStudyTask(sourceStorage,taskFields,null,stamp(1));
assert.equal(readLearningActivity(sourceStorage).events.length,0);
taskState=setStudyTaskDone(sourceStorage,taskState.tasks[0],true,stamp(1));
taskState=setStudyTaskDone(sourceStorage,taskState.tasks[0],false,stamp(2));
taskState=setStudyTaskDone(sourceStorage,taskState.tasks[0],true,stamp(2));
assert.equal(readLearningActivity(sourceStorage).events.filter(e=>e.type==="task").length,1);
let flash=readFlashcards(sourceStorage);
const card=getCards(flash,"Python")[0];
flash=recordReview(sourceStorage,card,undefined,"Good",stamp(1));
flash=recordReview(sourceStorage,card,flash.progress[card.id],"Good",stamp(1)+1000);
flash=recordReview(sourceStorage,card,flash.progress[card.id],"Good",stamp(2));
assert.equal(readLearningActivity(sourceStorage).events.filter(e=>e.type==="flashcard").length,2);
const cfg={subject:"Python",difficulty:"Mixed",count:3,minutes:5};
const interview=createInterview(cfg,stamp(2));
const correct=Object.fromEntries(interview.questionIds.map(id=>[id,questionById(id).correctIndex]));
const result=finishInterview(interview,correct,interview.startedAt+1000);
saveInterviewResult(sourceStorage,result);
saveInterviewResult(sourceStorage,result);
const blank=createInterview(cfg,stamp(2));
saveInterviewResult(sourceStorage,finishInterview(blank,{},blank.deadline));
assert.equal(readLearningActivity(sourceStorage).events.filter(e=>e.type==="interview").length,1);
let program=saveProgram(sourceStorage,{title:"Loop",language:"Python",code:"print(123)"});
program=saveProgram(sourceStorage,{title:"Loop revised",language:"Python",code:"print(456)"},program);
assert.equal(readLearningActivity(sourceStorage).events.filter(e=>e.type==="program").length,1);
const imported=[{title:"Another program",language:"Python",code:"print(7)",input:""}];
const plan=previewProgramImport(sourceStorage,imported);
commitProgramImport(sourceStorage,imported,plan.snapshot);
assert.equal(readLearningActivity(sourceStorage).events.filter(e=>e.type==="program").length,2);
const journal=readLearningActivity(sourceStorage);
assert.equal(journal.events.length,6);
assert.ok(!JSON.stringify(journal).includes("private note"));
assert.ok(!JSON.stringify(journal).includes("print(456)"));
const recovered=reconcileLearningActivity(sourceStorage);
assert.equal(recovered.ledger.events.length,6);
assert.deepEqual(recovered.warnings,[]);

// Simulate a workspace with only the older retained source records.
const old=storage("old:");
for(const [key,value] of map)if(key.startsWith("source:")&&key!=="source:"+LEARNING_ACTIVITY_KEY){
    map.set("old:"+key.slice("source:".length),value);
}
const first=reconcileLearningActivity(old);
assert.equal(first.ledger.events.length,5); // latest review only, not both previous dates
assert.equal(reconcileLearningActivity(old).ledger.events.length,5);
assert.ok(first.ledger.events.some(e=>e.type==="flashcard"&&e.day==="2027-01-02"));
assert.ok(!first.ledger.events.some(e=>e.type==="flashcard"&&e.day==="2027-01-01"));
deleteStudyTask(sourceStorage,taskState.tasks[0]);
deleteSavedProgram(sourceStorage,program);
deleteInterviewResult(sourceStorage,result.id);
assert.equal(reconcileLearningActivity(sourceStorage).ledger.events.length,6,"Historical activity remains after source deletion");

// A corrupt previous data source is isolated; other sources can still recover.
const partial=storage("partial:");
map.set("partial:codebook-programming-flashcards-v1","broken json");
map.set("partial:codebook-study-planner-v1",map.get("old:codebook-study-planner-v1"));
const partialResult=reconcileLearningActivity(partial);
assert.equal(partialResult.warnings.length,1);
assert.equal(partialResult.ledger.events.length,1);
assert.equal(map.get("partial:codebook-programming-flashcards-v1"),"broken json");

// Failure to record XP never makes the completed primary action fail.
const blocked=storage("blocked:",LEARNING_ACTIVITY_KEY);
const oldWarn=console.warn;
console.warn=()=>{};
try{
    let stored=saveStudyTask(blocked,taskFields,null,stamp(1));
    stored=setStudyTaskDone(blocked,stored.tasks[0],true,stamp(1));
    assert.equal(stored.tasks[0].completedAt,stamp(1));
    assert.equal(readStudyPlanner(blocked).tasks[0].completedAt,stamp(1));
    assert.equal(readLearningActivity(blocked).events.length,0);
    const recovery=reconcileLearningActivity(storage("blocked:"));
    assert.equal(recovery.ledger.events.length,1);
    const failedPrimary=storage("failed:","codebook-study-planner-v1");
    assert.throws(()=>saveStudyTask(failedPrimary,taskFields,null,stamp(1)));
    assert.equal(readLearningActivity(failedPrimary).events.length,0);
    const corrupt=storage("corrupt:");
    corrupt.setJSON(LEARNING_ACTIVITY_KEY,{version:2,events:[]});
    const before=map.get("corrupt:"+LEARNING_ACTIVITY_KEY);
    assert.throws(()=>readLearningActivity(corrupt));
    saveProgram(corrupt,{title:"Safe program",language:"Python",code:"print(1)"});
    assert.equal(getSavedPrograms(corrupt).length,1);
    assert.equal(map.get("corrupt:"+LEARNING_ACTIVITY_KEY),before);
}finally{console.warn=oldWarn;}

const cap=storage("cap:");
recordLearningActivities(cap,Array.from({length:MAX_LEARNING_EVENTS},(_,i)=>makeLearningEvent("task","task-"+i,stamp(1))));
assert.throws(()=>recordLearningActivities(cap,[makeLearningEvent("task","new-id",stamp(1))]));
assert.equal(readLearningActivity(cap).events.length,MAX_LEARNING_EVENTS);
console.log("PASS: XP and levels, 14 badge rules, deduplication, local calendar streaks, existing-data recovery, task/flashcard/interview/program hooks, account isolation, source deletion history, storage failure recovery, corrupt-data protection and retention cap.");
