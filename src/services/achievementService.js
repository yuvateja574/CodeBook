import {getSavedPrograms} from "./savedProgramsService.js";
import {readFlashcards} from "./flashcardService.js";
import {readInterviewHistory} from "./interviewService.js";
import {readStudyPlanner} from "./studyPlannerService.js";
import {
    activityTypes,activityDay,activityDayNumber,dayFromNumber,makeLearningEvent,
    readLearningActivity,recordLearningActivities
} from "./learningActivityLedger.js";

const BADGES=Object.freeze([
    {id:"first",icon:"sparkle",title:"First Steps",description:"Record your first learning activity.",metric:"events",target:1},
    {id:"task-5",icon:"calendar-check",title:"Study Organizer",description:"Complete 5 different study tasks.",metric:"task",target:5},
    {id:"task-20",icon:"list-check",title:"Plan in Action",description:"Complete 20 different study tasks.",metric:"task",target:20},
    {id:"card-1",icon:"cards",title:"Recall Starter",description:"Review your first flashcard.",metric:"uniqueCards",target:1},
    {id:"card-10",icon:"cards",title:"Recall Explorer",description:"Review 10 different flashcards.",metric:"uniqueCards",target:10},
    {id:"card-30",icon:"book-open",title:"Concept Builder",description:"Review 30 different flashcards.",metric:"uniqueCards",target:30},
    {id:"program-1",icon:"code",title:"First Program",description:"Save your first program entry.",metric:"program",target:1},
    {id:"program-5",icon:"folder-code",title:"Program Collection",description:"Save 5 different program entries.",metric:"program",target:5},
    {id:"interview-1",icon:"clipboard",title:"Interview Starter",description:"Finish an interview with at least one answer.",metric:"interview",target:1},
    {id:"interview-5",icon:"clipboard-check",title:"Interview Practice",description:"Finish 5 different answered mock interviews.",metric:"interview",target:5},
    {id:"interview-score",icon:"target",title:"Knowledge Check",description:"Score 80% or more in a mock interview of at least 3 questions.",metric:"strongInterviews",target:1},
    {id:"variety",icon:"layers",title:"Balanced Practice",description:"Try all four tracked learning activities.",metric:"activityKinds",target:4},
    {id:"days-3",icon:"calendar",title:"Learning Days",description:"Record learning activity on 3 different dates.",metric:"activeDays",target:3},
    {id:"streak-7",icon:"calendar-range",title:"Weekly Rhythm",description:"Record activity on 7 consecutive days.",metric:"longestStreak",target:7},
]);

// Older source records only contain their retained timestamps. Do not invent
// missing events. Flashcards expose only their latest review per card.
export function reconcileLearningActivity(storage){
    let ledger=readLearningActivity(storage);
    const candidates=[],warnings=[];
    const sources=[
        ["Saved programs",()=>getSavedPrograms(storage).map(record=>makeLearningEvent("program",record.id,record.createdAt))],
        ["Flashcards",()=>Object.entries(readFlashcards(storage).progress).map(([id,p])=>makeLearningEvent("flashcard",id,p.lastReviewedAt))],
        ["Interview history",()=>readInterviewHistory(storage).filter(r=>r.count>r.unanswered).map(r=>makeLearningEvent("interview",r.id,r.endedAt,{score:r.percentage,questionCount:r.count}))],
        ["Study planner",()=>readStudyPlanner(storage).tasks.filter(t=>t.completedAt!==null).map(t=>makeLearningEvent("task",t.id,t.completedAt))]
    ];
    for(const [label,collect] of sources){
        try{candidates.push(...collect());}
        catch(e){warnings.push(label+" could not be read: "+e.message);}
    }
    try{ledger=recordLearningActivities(storage,candidates,{notify:false});}
    catch(e){warnings.push("Some retained activity could not be added: "+e.message);}
    return {ledger,warnings};
}

export function summarizeAchievements(ledger,today=activityDay()){
    const todayNumber=activityDayNumber(today);
    const events=ledger.events.filter(e=>activityDayNumber(e.day)<=todayNumber);
    const counts={task:0,flashcard:0,interview:0,program:0};
    const distinctCards=new Set();
    const byDay=new Map();
    let xp=0,strongInterviews=0;
    for(const event of events){
        counts[event.type]++;
        xp+=activityTypes[event.type].xp;
        if(event.type==="flashcard")distinctCards.add(event.id);
        if(event.type==="interview"&&event.score>=80&&event.questionCount>=3)strongInterviews++;
        const day=activityDayNumber(event.day);
        byDay.set(day,(byDay.get(day)||0)+1);
    }
    const dates=[...byDay.keys()].sort((a,b)=>a-b);
    let streak=0,longestStreak=0,previous=null;
    for(const day of dates){
        streak=previous!==null&&day===previous+1?streak+1:1;
        longestStreak=Math.max(longestStreak,streak);
        previous=day;
    }
    // If today has not been used yet, the uninterrupted run through
    // yesterday still counts. No penalty, reminder, or XP deduction.
    const currentStreak=previous!==null&&(previous===todayNumber||previous===todayNumber-1)?streak:0;
    const activeDays=dates.length;
    const metrics={...counts,events:events.length,uniqueCards:distinctCards.size,strongInterviews,
        activityKinds:Object.values(counts).filter(n=>n>0).length,activeDays,longestStreak};
    const badges=BADGES.map(badge=>{
        const value=metrics[badge.metric];
        return {...badge,value,earned:value>=badge.target,progress:Math.min(100,Math.round(value/badge.target*100))};
    });
    const days=Array.from({length:14},(_,i)=>{
        const number=todayNumber-13+i;
        return {day:dayFromNumber(number),count:byDay.get(number)||0};
    });
    return {
        xp,level:Math.floor(xp/100)+1,levelProgress:xp%100,nextLevelXP:100-xp%100,
        activeDays,currentStreak,longestStreak,counts,badges,earned:badges.filter(b=>b.earned).length,
        days,recent:events.slice().sort((a,b)=>b.at-a.at),events:events.length
    };
}
