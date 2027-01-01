// The activity journal is separate from the underlying learning records.
// No account identifiers, source code, task text, answers or notes are copied here.
export const LEARNING_ACTIVITY_KEY="codebook-learning-activity-v1";
export const LEARNING_ACTIVITY_CHANGED="codebook-learning-activity-changed";
export const MAX_LEARNING_EVENTS=6000;
export const activityTypes=Object.freeze({
    task:Object.freeze({label:"Study tasks",description:"Study task completed",xp:25}),
    flashcard:Object.freeze({label:"Flashcard reviews",description:"Flashcard reviewed",xp:5}),
    interview:Object.freeze({label:"Mock interviews",description:"Mock interview completed",xp:30}),
    program:Object.freeze({label:"Saved programs",description:"Program saved",xp:15})
});
const DAY=86400000;

export function activityDay(at=Date.now()){
    if(!Number.isFinite(at)||at<0)throw new Error("Invalid activity time.");
    const date=new Date(at);
    if(!Number.isFinite(date.getTime())||date.getFullYear()<1900||date.getFullYear()>2199)throw new Error("Activity time is outside the supported calendar.");
    return [String(date.getFullYear()).padStart(4,"0"),String(date.getMonth()+1).padStart(2,"0"),String(date.getDate()).padStart(2,"0")].join("-");
}
export function activityDayNumber(day){
    if(typeof day!=="string"||!/^\d{4}-\d{2}-\d{2}$/.test(day))throw new Error("Invalid activity date.");
    const [year,month,d]=day.split("-").map(Number);
    if(year<1900||year>2199)throw new Error("Invalid activity year.");
    const date=new Date(Date.UTC(year,month-1,d));
    if(date.getUTCFullYear()!==year||date.getUTCMonth()!==month-1||date.getUTCDate()!==d)throw new Error("Invalid activity date.");
    return date.getTime()/DAY;
}
export function dayFromNumber(number){
    if(!Number.isInteger(number))throw new Error("Invalid day number.");
    const date=new Date(number*DAY);
    if(!Number.isFinite(date.getTime()))throw new Error("Invalid day number.");
    return date.toISOString().slice(0,10);
}
function eventIdentity(event){
    return JSON.stringify(event.type==="flashcard"?[event.type,event.id,event.day]:[event.type,event.id]);
}
function validateEvent(event){
    if(!event||!Object.hasOwn(activityTypes,event.type)||typeof event.id!=="string"||!event.id.trim()||event.id.length>160||
        !Number.isFinite(event.at)||event.at<0||!Number.isFinite(new Date(event.at).getTime()))throw new Error("Invalid learning activity.");
    activityDayNumber(event.day);
    // Do not compare event.day to a newly converted date: the local timezone
    // may have changed since this event was recorded.
    if(event.type==="interview"&&(!Number.isInteger(event.score)||event.score<0||event.score>100||
        !Number.isInteger(event.questionCount)||event.questionCount<1||event.questionCount>15))throw new Error("Invalid interview practice activity.");
}
export function makeLearningEvent(type,id,at=Date.now(),details={}){
    const event={type,id,at,day:activityDay(at)};
    if(type==="interview"){event.score=details.score;event.questionCount=details.questionCount;}
    validateEvent(event);
    return event;
}
export function readLearningActivity(storage){
    const state=storage.getJSON(LEARNING_ACTIVITY_KEY,{version:1,events:[]});
    if(!state||state.version!==1||!Array.isArray(state.events)||state.events.length>MAX_LEARNING_EVENTS)throw new Error("Invalid achievements history. Existing data has not been changed.");
    const keys=new Set();
    for(const event of state.events){
        validateEvent(event);
        const key=eventIdentity(event);
        if(keys.has(key))throw new Error("Duplicate achievements history. Existing data has not been changed.");
        keys.add(key);
    }
    return state;
}
export function recordLearningActivities(storage,incoming,{notify=true}={}){
    if(!Array.isArray(incoming))throw new Error("Invalid activity batch.");
    const state=readLearningActivity(storage);
    const events=state.events.slice();
    const existing=new Map(events.map((event,index)=>[eventIdentity(event),index]));
    const flashcardTimes=new Set(events.filter(e=>e.type==="flashcard").map(e=>JSON.stringify([e.id,e.at])));
    let changed=false;
    for(const event of incoming){
        validateEvent(event);
        const key=eventIdentity(event);
        const timeKey=JSON.stringify([event.id,event.at]);
        // The same historical review might convert to another date after a
        // timezone change. Its exact timestamp must not grant a new credit.
        if(event.type==="flashcard"&&flashcardTimes.has(timeKey))continue;
        if(existing.has(key)){
            const index=existing.get(key);
            const old=events[index];
            // Remember the most recent timestamp for this card-day, while
            // keeping its existing single credit and recorded calendar day.
            if(event.type==="flashcard"&&event.at>old.at){
                events[index]={...old,at:event.at};
                flashcardTimes.add(timeKey);changed=true;
            }
            continue;
        }
        existing.set(key,events.length);
        if(event.type==="flashcard")flashcardTimes.add(timeKey);
        // Keep only the narrow event schema. No task text or source code.
        const clean={type:event.type,id:event.id,at:event.at,day:event.day};
        if(event.type==="interview"){clean.score=event.score;clean.questionCount=event.questionCount;}
        events.push(clean);changed=true;
    }
    if(!changed)return state;
    if(events.length>MAX_LEARNING_EVENTS)throw new Error("Achievements history has reached its 6,000-event limit. Existing history is preserved.");
    const next={version:1,events};
    storage.setJSON(LEARNING_ACTIVITY_KEY,next);
    if(notify&&typeof window!=="undefined"){
        try{window.dispatchEvent(new Event(LEARNING_ACTIVITY_CHANGED));}catch{/* Core operation is already saved. */}
    }
    return next;
}

// Learning data is the primary record. If achievement storage is full or
// corrupt, do not undo or fail the user's completed learning operation.
export function tryRecordLearningActivities(storage,createEvents){
    try{return recordLearningActivities(storage,createEvents());}
    catch(error){
        console.warn("[CodeBook achievements] Activity was not saved:",error.message);
        return null;
    }
}
