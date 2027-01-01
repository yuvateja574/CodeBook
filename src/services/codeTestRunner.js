import {startBrowserPractice} from "./browserPracticeRunner";

export const MAX_TEST_CASES = 5;
export const MAX_TEST_SOURCE = 12000;
export const MAX_TEST_INPUT = 1000;
export const MAX_EXPECTED_OUTPUT = 4000;

export function normalizeTestOutput(text) {
    return String(text).replace(/\r\n?/g,"\n")
        .replace(/[ \t]+$/gm,"").replace(/\n+$/,"");
}

export function checkTestOutput(expected, actual) {
    return normalizeTestOutput(expected) === normalizeTestOutput(actual);
}

function runJavaScript({code,input,onOutput,onFinish}) {
    // ES5 JSON string literals avoid interpolating raw executable input.
    const inputLines = JSON.stringify(input.split(/\r?\n/))
        .replace(/\u2028/g,"\\u2028").replace(/\u2029/g,"\\u2029");
    const source = "var input = " + inputLines + ";\n" + code;
    if (source.length > 20000) throw new Error("JavaScript program and input are too large.");
    const worker = new Worker(new URL("../workers/javascriptPlayground.worker.js",import.meta.url),{type:"module"});
    let active = true;
    let timer = null;
    function cleanup() {
        clearTimeout(timer);
        worker.terminate();
    }
    function finish(status,detail="") {
        if (!active) return;
        active = false;
        cleanup();
        onFinish(status,detail);
    }
    worker.onmessage = event => {
        if (!active) return;
        const data=event.data;
        if (data?.type==="output" && typeof data.text==="string") onOutput(data.text+"\n");
        else if (data?.type==="done") finish("Completed");
        else if (data?.type==="error") finish("Execution failed",String(data.text||"JavaScript error.").slice(0,2000));
    };
    worker.onerror = event=>finish("Execution failed",event.message||"Unable to start JavaScript worker.");
    timer=setTimeout(()=>finish("Timed out","JavaScript time limit exceeded."),6000);
    try {worker.postMessage({code:source});}
    catch (error) {finish("Execution failed",error.message);}
    return {stop:()=>finish("Stopped","Execution stopped."),dispose:()=>{if(active){active=false;cleanup();}}};
}

export function executeTestCase({language,code,input,expected,onComplete}) {
    if (window.codebookDesktop?.isDesktop) throw new Error("Test Lab execution is web-only.");
    if (!["Python","JavaScript","SQL"].includes(language)) throw new Error("Unsupported test language.");
    if (typeof code!=="string" || !code.trim() || code.length>MAX_TEST_SOURCE) throw new Error("Enter 1 to 12,000 characters of source code.");
    if (typeof input!=="string" || input.length>MAX_TEST_INPUT) throw new Error("Test input exceeds 1,000 characters.");
    if (typeof expected!=="string" || expected.length>MAX_EXPECTED_OUTPUT) throw new Error("Expected output exceeds 4,000 characters.");
    let actual="";
    let truncated=false;
    const start=performance.now();
    function onOutput(text) {
        if (text.includes("[Output limit reached]") || text.includes("Console output limit reached.")) truncated=true;
        const remaining=14000-actual.length;
        if (text.length>remaining) truncated=true;
        if (remaining>0) actual+=text.slice(0,remaining);
    }
    function onFinish(status,detail="") {
        const completed=status==="Completed";
        const result=completed && !truncated ? (checkTestOutput(expected,actual)?"Passed":"Failed") : "Error";
        onComplete({
            status:result,
            actual,expected,
            detail:truncated?"Output limit reached; result cannot be verified.":detail || (completed?"":status),
            elapsed:Math.round(performance.now()-start)
        });
    }
    return language==="JavaScript"
        ? runJavaScript({code,input,onOutput,onFinish})
        : startBrowserPractice({language,code,input,testing:true,onOutput,onFinish});
}
