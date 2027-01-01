import assert from "node:assert/strict";
import {interviewSubjects,interviewQuestions,interviewDifficulties} from "../src/data/interviewQuestions.js";
import {interviewTasks} from "../src/data/interviewTasks.js";
import {INTERVIEW_KEY,filterInterviewQuestions,createInterview,questionById,secondsRemaining,finishInterview,saveInterviewResult,readInterviewHistory,deleteInterviewResult,interviewReview} from "../src/services/interviewService.js";

assert.equal(interviewSubjects.length,12);
assert.equal(interviewQuestions.length,72);
assert.equal(interviewTasks.length,12);
assert.equal(new Set(interviewQuestions.map(q=>q.id)).size,72);
for(const s of interviewSubjects){
    assert.equal(filterInterviewQuestions(s).length,6);
    assert.equal(interviewTasks.filter(t=>t.subject===s).length,1);
    for(const d of interviewDifficulties)assert.equal(filterInterviewQuestions(s,d).length,2);
}
for(const q of interviewQuestions){
    assert.ok(q.prompt.trim()&&q.explanation.trim());
    assert.equal(q.options.length,4);
    assert.equal(new Set(q.options).size,4);
    assert.ok(Number.isInteger(q.correctIndex)&&q.correctIndex>=0&&q.correctIndex<4);
}
for(const t of interviewTasks)assert.ok(t.title&&t.prompt&&t.example&&t.solution&&t.explanation);
assert.throws(()=>filterInterviewQuestions("unknown"));
assert.throws(()=>filterInterviewQuestions("Python","unknown"));
const now=1_800_000_000_000;
const cfg={subject:"Python",difficulty:"Mixed",count:5,minutes:5};
const session=createInterview(cfg,now,()=>0.25);
assert.equal(session.count,5);
assert.equal(new Set(session.questionIds).size,5);
assert.equal(session.deadline,now+300000);
assert.equal(secondsRemaining(session,now+1001),299);
assert.equal(secondsRemaining(session,now+300001),0);
assert.throws(()=>createInterview({...cfg,count:10},now));
assert.throws(()=>createInterview({...cfg,difficulty:"Advanced",count:3},now));
assert.throws(()=>createInterview({...cfg,minutes:0},now));
const correct=Object.fromEntries(session.questionIds.map(id=>[id,questionById(id).correctIndex]));
const perfect=finishInterview(session,correct,now+60000);
assert.equal(perfect.percentage,100);
assert.equal(perfect.correct,5);
assert.equal(perfect.reason,"submitted");
const mixed={...correct,[session.questionIds[0]]:(correct[session.questionIds[0]]+1)%4};
delete mixed[session.questionIds[1]];
const result=finishInterview(session,mixed,now+400000);
assert.equal(result.correct,3);
assert.equal(result.incorrect,1);
assert.equal(result.unanswered,1);
assert.equal(result.percentage,60);
assert.equal(result.reason,"timeout");
assert.equal(result.endedAt,session.deadline);
assert.deepEqual(interviewReview(result).map(r=>r.status),["Incorrect","Unanswered","Correct","Correct","Correct"]);
const blank=finishInterview(session,{},now);
assert.equal(blank.percentage,0);
assert.equal(blank.unanswered,5);
assert.throws(()=>finishInterview(session,{[session.questionIds[0]]:7},now));

const map=new Map();
const storage=scope=>({
    getJSON(k,fallback){const value=map.get(scope+k);return value===undefined?fallback:JSON.parse(value);},
    setJSON(k,v){map.set(scope+k,JSON.stringify(v));}
});
const a=storage("a:");
const b=storage("b:");
assert.deepEqual(readInterviewHistory(a),[]);
assert.equal(saveInterviewResult(a,result).length,1);
assert.equal(saveInterviewResult(a,result).length,1);
assert.throws(()=>saveInterviewResult(a,perfect));
assert.equal(readInterviewHistory(b).length,0);
assert.equal(readInterviewHistory(a)[0].percentage,60);
assert.throws(()=>saveInterviewResult(a,{...result,percentage:99}));
assert.equal(deleteInterviewResult(a,result.id).length,0);
for(let i=0;i<51;i++){
    const s=createInterview({...cfg,count:1},now+i*1000);
    saveInterviewResult(a,finishInterview(s,{},s.startedAt));
}
const history=readInterviewHistory(a);
assert.equal(history.length,50);
assert.equal(history[0].startedAt,now+50*1000);
assert.equal(history.at(-1).startedAt,now+1000);
a.setJSON(INTERVIEW_KEY,{version:2,results:[]});
const invalid=map.get("a:"+INTERVIEW_KEY);
assert.throws(()=>readInterviewHistory(a));
assert.throws(()=>saveInterviewResult(a,result));
assert.throws(()=>deleteInterviewResult(a,result.id));
assert.equal(map.get("a:"+INTERVIEW_KEY),invalid);
console.log("PASS: 72 unique questions, 12 exercises, filters, random selection, timer, scoring, explanations, history persistence/account isolation, 50-record cap, invalid history preservation.");
