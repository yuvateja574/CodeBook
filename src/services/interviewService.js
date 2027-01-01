import { makeLearningEvent, tryRecordLearningActivities } from "./learningActivityLedger.js";
import {interviewQuestions, interviewSubjects, interviewDifficulties} from "../data/interviewQuestions.js";

export const INTERVIEW_KEY = "codebook-interview-history-v1";
export const interviewCounts = Object.freeze([1,2,3,5,10,15]);
export const interviewMinutes = Object.freeze([3,5,10,15]);
const byId = new Map(interviewQuestions.map(q=>[q.id,q]));
const MAX_HISTORY = 50;

export function questionById(id){return byId.get(id);}
export function filterInterviewQuestions(subject="All subjects",difficulty="Mixed"){
    if(subject!=="All subjects" && !interviewSubjects.includes(subject)) throw new Error("Invalid subject.");
    if(difficulty!=="Mixed" && !interviewDifficulties.includes(difficulty)) throw new Error("Invalid difficulty.");
    return interviewQuestions.filter(q=>(subject==="All subjects"||q.subject===subject)&&(difficulty==="Mixed"||q.difficulty===difficulty));
}
function shuffle(items,random){
    const shuffled=items.slice();
    for(let i=shuffled.length-1;i>0;i--){
        const r=random();
        if(typeof r!=="number" || !Number.isFinite(r) || r<0 || r>=1) throw new Error("Invalid random value.");
        const j=Math.floor(r*(i+1));
        [shuffled[i],shuffled[j]]=[shuffled[j],shuffled[i]];
    }
    return shuffled;
}
function newId(){
    return globalThis.crypto?.randomUUID?.() || Array.from(globalThis.crypto.getRandomValues(new Uint32Array(4)), n=>n.toString(16)).join("-");
}

export function createInterview(config,now=Date.now(),random=Math.random){
    const {subject,difficulty,count,minutes}=config;
    const pool=filterInterviewQuestions(subject,difficulty);
    if(!interviewCounts.includes(count)||count>pool.length) throw new Error("Choose a question count available for this selection.");
    if(!interviewMinutes.includes(minutes)) throw new Error("Choose a valid time limit.");
    if(!Number.isFinite(now)||now<0) throw new Error("Invalid session time.");
    return {
        id:newId(),subject,difficulty,count,minutes,
        questionIds:shuffle(pool,random).slice(0,count).map(q=>q.id),
        startedAt:now,deadline:now+minutes*60_000
    };
}
export function secondsRemaining(session,now=Date.now()){
    return Math.max(0,Math.ceil((session.deadline-now)/1000));
}

function validateSession(session){
    if(!session || typeof session.id!=="string" || !/^[A-Za-z0-9-]{8,80}$/.test(session.id) ||
        !interviewCounts.includes(session.count)||!interviewMinutes.includes(session.minutes)||
        !Number.isFinite(session.startedAt)||session.startedAt<0||
        session.deadline!==session.startedAt+session.minutes*60000||
        !Array.isArray(session.questionIds)||session.questionIds.length!==session.count||
        new Set(session.questionIds).size!==session.count) throw new Error("Invalid interview session.");
    const pool=new Set(filterInterviewQuestions(session.subject,session.difficulty).map(q=>q.id));
    if(session.questionIds.some(id=>!pool.has(id))) throw new Error("Invalid interview question selection.");
}
function validChoice(q,value){return Number.isInteger(value)&&value>=0&&value<q.options.length;}
export function finishInterview(session,answers,now=Date.now()){
    validateSession(session);
    if(!answers||typeof answers!=="object"||Array.isArray(answers)||!Number.isFinite(now)) throw new Error("Invalid interview answers.");
    const items=session.questionIds.map(id=>{
        const q=questionById(id);
        const choice=Object.hasOwn(answers,id)?answers[id]:null;
        if(choice!==null&&!validChoice(q,choice))throw new Error("Invalid answer selection.");
        return {questionId:id,choice};
    });
    const correct=items.filter(item=>item.choice===questionById(item.questionId).correctIndex).length;
    const unanswered=items.filter(item=>item.choice===null).length;
    const endedAt=Math.min(session.deadline,Math.max(session.startedAt,now));
    return {
        ...session,endedAt,reason:now>=session.deadline?"timeout":"submitted",
        items,correct,incorrect:session.count-correct-unanswered,unanswered,
        percentage:Math.round(correct/session.count*100)
    };
}

function validateResult(result){
    validateSession(result);
    if(!Array.isArray(result.items)||result.items.length!==result.count||
        !Number.isFinite(result.endedAt)||result.endedAt<result.startedAt||result.endedAt>result.deadline||
        !["submitted","timeout"].includes(result.reason)||
        (result.reason==="timeout")!==(result.endedAt===result.deadline))throw new Error("Invalid saved interview result.");
    const answers=Object.create(null);
    for(let i=0;i<result.items.length;i++){
        const item=result.items[i];
        if(!item||item.questionId!==result.questionIds[i])throw new Error("Invalid saved question order.");
        answers[item.questionId]=item.choice;
    }
    const expected=finishInterview(result,answers,result.endedAt);
    for(const field of ["correct","incorrect","unanswered","percentage","reason"]){
        if(result[field]!==expected[field])throw new Error("Invalid saved interview score.");
    }
}

export function readInterviewHistory(storage){
    const stored=storage.getJSON(INTERVIEW_KEY,{version:1,results:[]});
    if(!stored||stored.version!==1||!Array.isArray(stored.results)||stored.results.length>MAX_HISTORY)throw new Error("Invalid interview history. Existing data has not been changed.");
    const ids=new Set();
    for(const result of stored.results){
        validateResult(result);
        if(ids.has(result.id))throw new Error("Duplicate saved interview. Existing data has not been changed.");
        ids.add(result.id);
    }
    return stored.results.slice().sort((a,b)=>b.endedAt-a.endedAt);
}
export function saveInterviewResult(storage,result){
    validateResult(result);
    const history=readInterviewHistory(storage);
    const existing=history.find(item=>item.id===result.id);
    if(existing){
        if(JSON.stringify(existing)!==JSON.stringify(result))throw new Error("This interview ID already has a different saved result.");
        if(result.count>result.unanswered)tryRecordLearningActivities(storage,()=>[makeLearningEvent("interview",result.id,result.endedAt,{score:result.percentage,questionCount:result.count})]);
        return history;
    }
    const next=[result,...history].sort((a,b)=>b.endedAt-a.endedAt).slice(0,MAX_HISTORY);
    storage.setJSON(INTERVIEW_KEY,{version:1,results:next});
    if(result.count>result.unanswered)tryRecordLearningActivities(storage,()=>[makeLearningEvent("interview",result.id,result.endedAt,{score:result.percentage,questionCount:result.count})]);
    return next;
}
export function deleteInterviewResult(storage,id){
    const history=readInterviewHistory(storage);
    const next=history.filter(item=>item.id!==id);
    storage.setJSON(INTERVIEW_KEY,{version:1,results:next});
    return next;
}
export function interviewReview(result){
    validateResult(result);
    return result.items.map(({questionId,choice})=>{
        const question=questionById(questionId);
        return {question,choice,status:choice===null?"Unanswered":choice===question.correctIndex?"Correct":"Incorrect"};
    });
}
