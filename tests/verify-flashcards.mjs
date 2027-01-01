import assert from "node:assert/strict";
import {builtInFlashcards, flashcardSubjects} from "../src/data/programmingFlashcards.js";
import {FLASHCARD_KEY, readFlashcards, getCards, cardStatus, flashcardStats, makeReviewQueue,
    nextReview, intervalLabel, recordReview, saveCustomFlashcard, deleteCustomFlashcard} from "../src/services/flashcardService.js";

const store = new Map();
function makeStorage(scope) {
    return {
        scope,
        getKey: k=>scope+":"+k,
        getJSON(k,fallback){const v=store.get(this.getKey(k));return v===undefined?fallback:JSON.parse(v);},
        setJSON(k,value){store.set(this.getKey(k),JSON.stringify(value));}
    };
}
const storage = makeStorage("user-a");
const other = makeStorage("user-b");
const now = 1_800_000_000_000;
const day = 86_400_000;
assert.equal(flashcardSubjects.length,12);
assert.equal(builtInFlashcards.length,120);
assert.equal(new Set(builtInFlashcards.map(c=>c.id)).size,120);
for(const subject of flashcardSubjects){
    const cards=builtInFlashcards.filter(c=>c.subject===subject);
    assert.equal(cards.length,10);
    for(const c of cards){assert.ok(c.question.trim() && c.answer.trim());}
}
let state=readFlashcards(storage);
const card=getCards(state,"Python")[0];
assert.deepEqual(flashcardStats(getCards(state,"Python"),state.progress,now),{total:10,new:10,due:0,scheduled:0,reviewed:0});
assert.equal(makeReviewQueue(getCards(state,"Python"),state.progress,"due",now).length,10);
assert.equal(cardStatus(undefined,now),"New");
assert.equal(nextReview(undefined,"Again",now).dueAt,now+600_000);
assert.equal(intervalLabel(undefined,"Again"),"10 min");
assert.equal(nextReview(undefined,"Hard",now).dueAt,now+day);
assert.equal(nextReview(undefined,"Good",now).dueAt,now+3*day);
assert.equal(nextReview(undefined,"Easy",now).dueAt,now+7*day);
assert.equal(nextReview({intervalDays:180,reviews:8},"Easy",now).intervalDays,180);
assert.throws(()=>nextReview(undefined,"Invalid",now));
state=recordReview(storage,card,undefined,"Good",now);
assert.equal(state.progress[card.id].reviews,1);
assert.equal(cardStatus(state.progress[card.id],now),"Scheduled");
assert.equal(cardStatus(state.progress[card.id],now+3*day),"Due");
assert.equal(makeReviewQueue(getCards(state,"Python"),state.progress,"due",now).length,9);
assert.equal(makeReviewQueue(getCards(state,"Python"),state.progress,"all",now).length,10);
assert.equal(makeReviewQueue(getCards(state,"Python"),state.progress,"due",now+3*day)[0],card.id);
assert.throws(()=>recordReview(storage,card,undefined,"Good",now));
state=recordReview(storage,card,state.progress[card.id],"Easy",now+3*day);
assert.equal(state.progress[card.id].intervalDays,9);
assert.equal(state.progress[card.id].reviews,2);
assert.deepEqual(readFlashcards(other).progress,{});
assert.deepEqual(state,readFlashcards(storage));
assert.throws(()=>saveCustomFlashcard(storage,{subject:"Python",question:"",answer:"a"}));
assert.throws(()=>saveCustomFlashcard(storage,{subject:"Unknown",question:"q",answer:"a"}));
state=saveCustomFlashcard(storage,{subject:"SQL",question:"What is DISTINCT?",answer:"Removes duplicate result rows."});
const custom=state.custom[0];
assert.equal(getCards(state,"SQL",true).length,1);
assert.equal(getCards(state,"SQL").length,11);
assert.equal(readFlashcards(other).custom.length,0);
state=recordReview(storage,custom,undefined,"Hard",now);
assert.ok(state.progress[custom.id]);
state=saveCustomFlashcard(storage,{...custom,answer:"Returns distinct result rows."},custom);
assert.equal(state.custom[0].version,2);
assert.equal(state.progress[custom.id],undefined);
assert.throws(()=>saveCustomFlashcard(storage,custom,custom));
assert.throws(()=>recordReview(storage,custom,undefined,"Good",now));
assert.throws(()=>deleteCustomFlashcard(storage,custom));
state=deleteCustomFlashcard(storage,state.custom[0]);
assert.equal(state.custom.length,0);
assert.equal(state.progress[custom.id],undefined);
storage.setJSON(FLASHCARD_KEY,{version:123,custom:[],progress:{}});
const original=JSON.stringify(storage.getJSON(FLASHCARD_KEY));
assert.throws(()=>readFlashcards(storage));
assert.throws(()=>saveCustomFlashcard(storage,{subject:"Python",question:"Q",answer:"A"}));
assert.equal(JSON.stringify(storage.getJSON(FLASHCARD_KEY)),original);
console.log("PASS: 120 unique cards / 12 subjects, scheduling, due queues, persistence, account scope, custom CRUD, stale revisions, invalid storage preservation.");
