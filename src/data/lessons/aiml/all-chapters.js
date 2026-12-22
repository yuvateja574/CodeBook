
/* =====================================================
   CODEBOOK - ARTIFICIAL INTELLIGENCE & MACHINE LEARNING
   30 Chapters | 180 Lessons | 540 Python Examples
===================================================== */

// =====================================================
// LESSON GENERATOR
// =====================================================

function topic(title, explanation, formula, steps, program, cases) {
    return {
        title,
        explanation,
        formula,
        steps,

        examples: cases.map(([name, input, output]) => ({
            operator: name,
            title: `${title} - ${name}`,
            explanation,
            formula,
            syntax: input,

            code: `${program.trim()}\n\n${input}`,

            output: String(output),

            working:
                `Formula / Principle:\n${formula}\n\n` +
                steps.map((step, i) =>
                    `${i + 1}. ${step}`
                ).join("\n"),

            mistake:
                "Check input dimensions, data types, mathematical assumptions and required libraries.",

            practice:
                `Modify the input of ${title} and explain the new result.`
        }))
    };
}

function chapter(number, category, topics, level = "Beginner") {
    return topics.map((item, index) => ({
        id: `aiml-${number}-${index + 1}`,

        category:
            `${String(number).padStart(2, "0")}. ${category}`,

        title: item.title,
        level,
        explanation: item.explanation,
        formula: item.formula,

        points: [
            `Formula / Principle: ${item.formula}`,
            ...item.steps
        ],

        syntax: item.examples[0].syntax,
        code: item.examples[0].code,
        output: item.examples[0].output,
        practice: item.examples[0].practice,

        examples: item.examples,

        interview:
            `Explain ${item.title}, its working, assumptions and applications.`
    }));
}

// Compact helper for defining three individual examples.

function t(title, explanation, formula, steps, program,
           input1, output1,
           input2, output2,
           input3, output3) {

    return topic(
        title,
        explanation,
        formula,
        steps.split("|"),
        program,
        [
            ["Example 1", input1, output1],
            ["Example 2", input2, output2],
            ["Example 3", input3, output3]
        ]
    );
}

// =====================================================
// CHAPTER 01 - INTRODUCTION TO AI
// =====================================================

const chapter01 = chapter(1, "Introduction to AI", [

    t("Rule Based AI",
      "Rule-based systems make decisions using predefined conditions.",
      "IF condition THEN action",
      "Receive input|Evaluate rules|Return the matching decision",
      `def classify(score):
    return "Pass" if score >= 40 else "Fail"`,
      "print(classify(75))", "Pass",
      "print(classify(25))", "Fail",
      "print(classify(40))", "Pass"),

    t("Pattern Recognition",
      "Pattern recognition identifies similarities in observations.",
      "Distance = abs(x - reference)",
      "Compare input with references|Calculate distances|Choose the nearest reference",
      `def recognize(x, patterns):
    return min(patterns, key=lambda p: abs(p-x))`,
      "print(recognize(8,[1,5,10]))", "10",
      "print(recognize(2,[1,5,10]))", "1",
      "print(recognize(6,[1,5,10]))", "5"),

    t("Decision Making",
      "An AI decision system selects an action according to a criterion.",
      "Best action = argmax(score)",
      "Receive available actions|Compare their scores|Select the highest score",
      `def decide(actions):
    return max(actions,key=actions.get)`,
      "print(decide({'A':5,'B':9}))", "B",
      "print(decide({'Study':10,'Play':3}))", "Study",
      "print(decide({'X':2}))", "X"),

    t("Prediction",
      "A simple predictive model estimates an output from an input.",
      "y = mx + b",
      "Receive input|Multiply by coefficient|Add intercept",
      `def predict(x,m,b):
    return m*x+b`,
      "print(predict(5,2,1))", "11",
      "print(predict(10,3,0))", "30",
      "print(predict(0,2,5))", "5"),

    t("Classification",
      "Classification assigns an observation to a category.",
      "Class = 1 if x >= threshold else 0",
      "Receive observation|Compare with threshold|Return class label",
      `def classify(x,threshold):
    return int(x>=threshold)`,
      "print(classify(80,50))", "1",
      "print(classify(20,50))", "0",
      "print(classify(50,50))", "1"),

    t("AI Performance Measurement",
      "Accuracy measures the proportion of correct predictions.",
      "Accuracy = Correct / Total",
      "Compare predictions with actual labels|Count matches|Divide by total",
      `def accuracy(actual,predicted):
    return sum(a==b for a,b in zip(actual,predicted))/len(actual)`,
      "print(accuracy([1,0,1],[1,0,1]))", "1.0",
      "print(accuracy([1,0],[1,1]))", "0.5",
      "print(accuracy([0,0],[1,1]))", "0.0")
]);

// =====================================================
// CHAPTER 02 - INTELLIGENT AGENTS
// =====================================================

const chapter02 = chapter(2, "Intelligent Agents", [

    t("Simple Reflex Agent",
      "A reflex agent selects actions from current percepts.",
      "Action = rule(percept)",
      "Observe environment|Match condition|Return action",
      `def agent(percept):
    return "Clean" if percept=="Dirty" else "Wait"`,
      "print(agent('Dirty'))", "Clean",
      "print(agent('Clean'))", "Wait",
      "print(agent('Dirty'))", "Clean"),

    t("Model Based Agent",
      "A model-based agent maintains information about its environment.",
      "State(t+1) = update(State(t), percept)",
      "Store current state|Receive new observation|Update the model",
      `def update(state,room,status):
    state[room]=status
    return state`,
      "print(update({},'A','Clean'))", "{'A': 'Clean'}",
      "print(update({'A':'Dirty'},'A','Clean'))", "{'A': 'Clean'}",
      "print(update({},'B','Dirty'))", "{'B': 'Dirty'}"),

    t("Goal Based Agent",
      "A goal-based agent chooses actions that move toward a goal.",
      "Action reduces distance to goal",
      "Compare current and goal positions|Choose direction|Stop at goal",
      `def agent(current,goal):
    if current==goal:
        return "Stop"
    return "Right" if current<goal else "Left"`,
      "print(agent(2,5))", "Right",
      "print(agent(5,2))", "Left",
      "print(agent(3,3))", "Stop"),

    t("Utility Based Agent",
      "A utility-based agent compares the benefits and costs of actions.",
      "Utility = Benefit - Cost",
      "Calculate each utility|Compare alternatives|Choose maximum utility",
      `def choose(actions):
    return max(actions,key=lambda x:actions[x][0]-actions[x][1])`,
      "print(choose({'A':(10,2),'B':(9,5)}))", "A",
      "print(choose({'A':(5,4),'B':(8,2)}))", "B",
      "print(choose({'X':(3,1)}))", "X"),

    t("Learning Agent",
      "A learning agent updates an estimate using feedback.",
      "Qnew = Qold + alpha*(reward-Qold)",
      "Receive feedback|Calculate prediction error|Update estimate",
      `def learn(q,reward,alpha):
    return round(q+alpha*(reward-q),3)`,
      "print(learn(0,10,0.5))", "5.0",
      "print(learn(5,10,0.2))", "6.0",
      "print(learn(10,0,0.5))", "5.0"),

    t("Environment State Transition",
      "A transition function describes how actions change states.",
      "Next state = T(state, action)",
      "Receive current position|Apply movement|Return new state",
      `def transition(position,action):
    return position+{'Left':-1,'Right':1,'Wait':0}[action]`,
      "print(transition(5,'Left'))", "4",
      "print(transition(5,'Right'))", "6",
      "print(transition(5,'Wait'))", "5")
]);

// =====================================================
// CHAPTER 03 - UNINFORMED SEARCH
// =====================================================

const searchGraph = `
graph = {
    'A':['B','C'],
    'B':['D'],
    'C':['E'],
    'D':[],
    'E':[]
}
`;

const bfs = searchGraph + `
from collections import deque

def bfs(graph,start):
    queue=deque([start])
    seen={start}
    result=[]
    while queue:
        node=queue.popleft()
        result.append(node)
        for child in graph.get(node,[]):
            if child not in seen:
                seen.add(child)
                queue.append(child)
    return result
`;

const dfs = searchGraph + `
def dfs(graph,start):
    seen=set()
    result=[]
    def visit(node):
        if node in seen:
            return
        seen.add(node)
        result.append(node)
        for child in graph.get(node,[]):
            visit(child)
    visit(start)
    return result
`;

const chapter03 = chapter(3, "Uninformed Search", [

    t("Breadth First Search",
      "BFS explores nodes level by level using a queue.",
      "Time O(V+E); Space O(V)",
      "Enqueue start|Visit nearest unvisited nodes|Continue until queue is empty",
      bfs,
      "print(bfs(graph,'A'))", "['A', 'B', 'C', 'D', 'E']",
      "print(bfs(graph,'B'))", "['B', 'D']",
      "print(bfs(graph,'E'))", "['E']"),

    t("Depth First Search",
      "DFS explores a branch before backtracking.",
      "Time O(V+E); Space O(V)",
      "Visit start|Explore unvisited children recursively|Backtrack",
      dfs,
      "print(dfs(graph,'A'))", "['A', 'B', 'D', 'C', 'E']",
      "print(dfs(graph,'C'))", "['C', 'E']",
      "print(dfs(graph,'D'))", "['D']"),

    t("Depth Limited Search",
      "Depth-limited search stops expansion at a specified depth.",
      "Time O(b^L) for a search tree",
      "Start at root|Reduce remaining depth|Stop at depth zero",
      searchGraph + `
def dls(node,limit):
    result=[node]
    if limit>0:
        for child in graph[node]:
            result.extend(dls(child,limit-1))
    return result`,
      "print(dls('A',0))", "['A']",
      "print(dls('A',1))", "['A', 'B', 'C']",
      "print(dls('A',2))", "['A', 'B', 'D', 'C', 'E']"),

    t("Iterative Deepening Search",
      "Iterative deepening repeatedly increases a depth limit.",
      "Time O(b^d) for branching factor b > 1",
      "Begin at depth zero|Perform limited search|Increase limit until goal is found",
      searchGraph + `
def ids(start,goal,max_depth):
    def find(node,depth):
        if node==goal:
            return True
        if depth==0:
            return False
        return any(find(x,depth-1) for x in graph[node])
    for depth in range(max_depth+1):
        if find(start,depth):
            return depth
    return -1`,
      "print(ids('A','D',3))", "2",
      "print(ids('A','B',3))", "1",
      "print(ids('A','Z',3))", "-1"),

    t("Uniform Cost Search",
      "UCS expands the node with the lowest accumulated cost.",
      "Priority = g(n)",
      "Initialize priority queue|Expand cheapest path|Update lower-cost alternatives",
      `import heapq

def ucs(graph,start,goal):
    queue=[(0,start)]
    best={start:0}
    while queue:
        cost,node=heapq.heappop(queue)
        if cost!=best[node]:
            continue
        if node==goal:
            return cost
        for child,w in graph[node]:
            new=cost+w
            if new<best.get(child,float('inf')):
                best[child]=new
                heapq.heappush(queue,(new,child))
    return None`,
      "print(ucs({0:[(1,3)],1:[]},0,1))", "3",
      "print(ucs({0:[]},0,0))", "0",
      "print(ucs({0:[],1:[]},0,1))", "None"),

    t("Search Path Reconstruction",
      "Parent references reconstruct a discovered search path.",
      "Path = reverse(parent chain)",
      "Start at goal|Follow parents|Reverse path",
      `def path(parent,goal):
    result=[]
    while goal is not None:
        result.append(goal)
        goal=parent[goal]
    return result[::-1]`,
      "print(path({'A':None,'B':'A'},'B'))", "['A', 'B']",
      "print(path({0:None,1:0,2:1},2))", "[0, 1, 2]",
      "print(path({'A':None},'A'))", "['A']")
], "Intermediate");

// =====================================================
// CHAPTER 04 - INFORMED SEARCH
// =====================================================

const chapter04 = chapter(4, "Informed Search and A Star", [

    t("Manhattan Distance",
      "Manhattan distance measures axis-aligned separation.",
      "d = |x1-x2| + |y1-y2|",
      "Calculate coordinate differences|Take absolute values|Add differences",
      `def distance(a,b):
    return sum(abs(x-y) for x,y in zip(a,b))`,
      "print(distance((0,0),(3,4)))", "7",
      "print(distance((1,2),(1,5)))", "3",
      "print(distance((2,2),(2,2)))", "0"),

    t("Euclidean Distance",
      "Euclidean distance measures straight-line separation.",
      "d = sqrt(sum((xi-yi)^2))",
      "Subtract coordinates|Square differences|Take square root of sum",
      `import math

def distance(a,b):
    return round(math.sqrt(sum((x-y)**2 for x,y in zip(a,b))),3)`,
      "print(distance((0,0),(3,4)))", "5.0",
      "print(distance((1,1),(1,4)))", "3.0",
      "print(distance((2,2),(2,2)))", "0.0"),

    t("Greedy Best First Search",
      "Greedy search prioritizes the smallest heuristic estimate.",
      "f(n) = h(n)",
      "Evaluate available nodes|Choose lowest heuristic|Expand selected node",
      `def choose(nodes,heuristic):
    return min(nodes,key=lambda n:heuristic[n])`,
      "print(choose(['A','B'],{'A':5,'B':2}))", "B",
      "print(choose([1,2],{1:0,2:4}))", "1",
      "print(choose(['X'],{'X':3}))", "X"),

    t("A Star Evaluation Function",
      "A star combines accumulated cost and estimated remaining cost.",
      "f(n) = g(n) + h(n)",
      "Calculate path cost|Estimate remaining cost|Add both values",
      `def evaluate(g,h):
    return g+h`,
      "print(evaluate(5,3))", "8",
      "print(evaluate(0,7))", "7",
      "print(evaluate(10,0))", "10"),

    t("A Star Search",
      "A star can find an optimal path using a suitable admissible heuristic.",
      "Priority = g(n) + h(n)",
      "Initialize frontier|Expand lowest estimated total cost|Update improved paths",
      `import heapq

def astar(graph,h,start,goal):
    queue=[(h[start],0,start)]
    best={start:0}
    while queue:
        f,g,node=heapq.heappop(queue)
        if g!=best[node]:
            continue
        if node==goal:
            return g
        for child,w in graph[node]:
            new=g+w
            if new<best.get(child,float('inf')):
                best[child]=new
                heapq.heappush(queue,(new+h[child],new,child))
    return None`,
      "print(astar({0:[(1,2)],1:[]},{0:2,1:0},0,1))", "2",
      "print(astar({0:[]},{0:0},0,0))", "0",
      "print(astar({0:[],1:[]},{0:0,1:0},0,1))", "None"),

    t("Heuristic Admissibility",
      "An admissible heuristic never overestimates the true remaining cost.",
      "h(n) <= h*(n)",
      "Receive estimated costs|Compare with true costs|Check all estimates",
      `def admissible(h,actual):
    return all(0<=x<=y for x,y in zip(h,actual))`,
      "print(admissible([2,1,0],[3,2,0]))", "True",
      "print(admissible([5,0],[3,0]))", "False",
      "print(admissible([0],[0]))", "True")
], "Intermediate");

// =====================================================
// CHAPTER 05 - KNOWLEDGE REPRESENTATION
// =====================================================

const chapter05 = chapter(5, "Knowledge Representation", [

    t("Propositional Logic",
      "Propositions represent statements that are true or false.",
      "P AND Q",
      "Receive truth values|Apply logical conjunction|Return result",
      `def conjunction(p,q):
    return p and q`,
      "print(conjunction(True,True))", "True",
      "print(conjunction(True,False))", "False",
      "print(conjunction(False,False))", "False"),

    t("Logical Disjunction",
      "Disjunction is true when at least one proposition is true.",
      "P OR Q",
      "Receive propositions|Apply OR|Return truth value",
      `def disjunction(p,q):
    return p or q`,
      "print(disjunction(True,False))", "True",
      "print(disjunction(False,False))", "False",
      "print(disjunction(True,True))", "True"),

    t("Logical Implication",
      "Implication is false only when its premise is true and conclusion false.",
      "P implies Q = NOT P OR Q",
      "Negate premise|Combine with conclusion|Return result",
      `def implies(p,q):
    return not p or q`,
      "print(implies(True,False))", "False",
      "print(implies(False,False))", "True",
      "print(implies(True,True))", "True"),

    t("Predicate Logic",
      "Predicates describe properties of objects.",
      "P(x) = condition(x)",
      "Receive object|Evaluate property|Return truth value",
      `def even(x):
    return x%2==0`,
      "print(even(4))", "True",
      "print(even(7))", "False",
      "print(even(0))", "True"),

    t("Forward Chaining",
      "Forward chaining derives new facts from existing facts and rules.",
      "A and A implies B therefore B",
      "Initialize known facts|Apply satisfied rules|Repeat until no facts change",
      `def infer(facts,rules):
    facts=set(facts)
    changed=True
    while changed:
        changed=False
        for premise,conclusion in rules:
            if premise in facts and conclusion not in facts:
                facts.add(conclusion)
                changed=True
    return sorted(facts)`,
      "print(infer(['A'],[('A','B'),('B','C')]))", "['A', 'B', 'C']",
      "print(infer(['X'],[('A','B')]))", "['X']",
      "print(infer([],[]))", "[]"),

    t("Knowledge Graph",
      "Knowledge graphs represent entities and relationships.",
      "Triple = (subject, relation, object)",
      "Store relationship triples|Match subject and relation|Return related objects",
      `def query(triples,subject,relation):
    return [o for s,r,o in triples if s==subject and r==relation]`,
      "print(query([('Python','type','Language')],'Python','type'))", "['Language']",
      "print(query([('AI','field','CS')],'AI','field'))", "['CS']",
      "print(query([],'A','B'))", "[]")
]);

// =====================================================
// CHAPTER 06 - PROBABILITY AND STATISTICS
// =====================================================

const chapter06 = chapter(6, "Probability and Statistics", [

    t("Arithmetic Mean",
      "Mean measures the average of observations.",
      "Mean = sum(x)/n",
      "Add observations|Count observations|Divide total by count",
      `def mean(a):
    return sum(a)/len(a)`,
      "print(mean([2,4,6]))", "4.0",
      "print(mean([10,20]))", "15.0",
      "print(mean([5]))", "5.0"),

    t("Median",
      "Median is the middle value of ordered observations.",
      "Median = middle value or mean of two middle values",
      "Sort observations|Locate middle positions|Return median",
      `from statistics import median`,
      "print(median([3,1,2]))", "2",
      "print(median([1,2,3,4]))", "2.5",
      "print(median([8]))", "8"),

    t("Population Variance",
      "Variance measures average squared deviation from the mean.",
      "Variance = sum((xi-mu)^2)/n",
      "Calculate mean|Square deviations|Average squared deviations",
      `from statistics import pvariance`,
      "print(pvariance([1,1,3,3]))", "1",
      "print(pvariance([5,5,5]))", "0",
      "print(pvariance([2,6]))", "4"),

    t("Standard Deviation",
      "Standard deviation is the square root of variance.",
      "SD = sqrt(variance)",
      "Calculate variance|Take square root|Interpret spread",
      `from statistics import pstdev`,
      "print(pstdev([1,1,3,3]))", "1.0",
      "print(pstdev([5,5]))", "0.0",
      "print(pstdev([2,6]))", "2.0"),

    t("Conditional Probability",
      "Conditional probability measures likelihood given another event.",
      "P(A|B) = P(A and B)/P(B)",
      "Receive joint probability|Receive conditioning probability|Divide",
      `def conditional(joint,b):
    return round(joint/b,4)`,
      "print(conditional(0.2,0.5))", "0.4",
      "print(conditional(0.3,0.6))", "0.5",
      "print(conditional(0.5,0.5))", "1.0"),

    t("Bayes Theorem",
      "Bayes theorem updates probabilities using observed evidence.",
      "P(A|B) = P(B|A)*P(A)/P(B)",
      "Receive prior probability|Multiply by likelihood|Divide by evidence probability",
      `def bayes(prior,likelihood,evidence):
    return round(prior*likelihood/evidence,4)`,
      "print(bayes(0.2,0.8,0.4))", "0.4",
      "print(bayes(0.5,0.6,0.5))", "0.6",
      "print(bayes(0.1,0.9,0.3))", "0.3")
]);

// =====================================================
// CHAPTER 07 - LINEAR ALGEBRA
// =====================================================

const chapter07 = chapter(7, "Linear Algebra", [

    t("Vector Addition",
      "Vector addition combines corresponding components.",
      "c_i = a_i + b_i",
      "Receive equal-length vectors|Add corresponding values|Return vector",
      `def add(a,b):
    return [x+y for x,y in zip(a,b)]`,
      "print(add([1,2],[3,4]))", "[4, 6]",
      "print(add([-1,2],[1,3]))", "[0, 5]",
      "print(add([5],[2]))", "[7]"),

    t("Dot Product",
      "The dot product combines two vectors into a scalar.",
      "a dot b = sum(ai*bi)",
      "Multiply corresponding components|Add products|Return scalar",
      `def dot(a,b):
    return sum(x*y for x,y in zip(a,b))`,
      "print(dot([1,2],[3,4]))", "11",
      "print(dot([1,0],[0,1]))", "0",
      "print(dot([2,3],[2,3]))", "13"),

    t("Vector Norm",
      "The L2 norm measures vector magnitude.",
      "||x||2 = sqrt(sum(xi^2))",
      "Square components|Add squares|Take square root",
      `import math

def norm(a):
    return round(math.sqrt(sum(x*x for x in a)),3)`,
      "print(norm([3,4]))", "5.0",
      "print(norm([0,0]))", "0.0",
      "print(norm([1,1]))", "1.414"),

    t("Matrix Transpose",
      "Transpose exchanges matrix rows and columns.",
      "B[i,j] = A[j,i]",
      "Read matrix|Group corresponding columns|Return transposed matrix",
      `def transpose(a):
    return [list(row) for row in zip(*a)]`,
      "print(transpose([[1,2],[3,4]]))", "[[1, 3], [2, 4]]",
      "print(transpose([[1,2,3]]))", "[[1], [2], [3]]",
      "print(transpose([[5]]))", "[[5]]"),

    t("Matrix Multiplication",
      "Matrix multiplication combines row-column dot products.",
      "C[i,j] = sum(A[i,k]*B[k,j])",
      "Select each row|Select each column|Calculate dot products",
      `def multiply(a,b):
    return [[sum(x*y for x,y in zip(row,col))
             for col in zip(*b)] for row in a]`,
      "print(multiply([[1,2]],[[3],[4]]))", "[[11]]",
      "print(multiply([[1,0],[0,1]],[[2,3],[4,5]]))", "[[2, 3], [4, 5]]",
      "print(multiply([[3]],[[4]]))", "[[12]]"),

    t("Matrix Determinant",
      "A determinant describes properties of a square linear transformation.",
      "det(A) = ad-bc for a 2x2 matrix",
      "Read matrix entries|Multiply diagonal pairs|Subtract products",
      `def determinant(a):
    return a[0][0]*a[1][1]-a[0][1]*a[1][0]`,
      "print(determinant([[1,2],[3,4]]))", "-2",
      "print(determinant([[1,0],[0,1]]))", "1",
      "print(determinant([[2,4],[1,2]]))", "0")
]);

// =====================================================
// CHAPTER 08 - NUMPY
// =====================================================

const chapter08 = chapter(8, "NumPy", [

    t("NumPy Arrays",
      "NumPy provides multidimensional numerical arrays.",
      "Array = ordered numerical elements",
      "Import NumPy|Create array|Display values",
      `import numpy as np

def array(a):
    return np.array(a).tolist()`,
      "print(array([1,2,3]))", "[1, 2, 3]",
      "print(array([[1,2],[3,4]]))", "[[1, 2], [3, 4]]",
      "print(array([]))", "[]"),

    t("Array Shape",
      "Shape describes the size of every array dimension.",
      "shape = (d1,d2,...,dk)",
      "Create array|Read shape attribute|Return dimensions",
      `import numpy as np

def shape(a):
    return np.array(a).shape`,
      "print(shape([1,2,3]))", "(3,)",
      "print(shape([[1,2],[3,4]]))", "(2, 2)",
      "print(shape([[1,2,3]]))", "(1, 3)"),

    t("Reshaping Arrays",
      "Reshaping changes dimensions without changing element count.",
      "Old size = New size",
      "Create array|Choose compatible dimensions|Reshape",
      `import numpy as np

def reshape(a,r,c):
    return np.array(a).reshape(r,c).tolist()`,
      "print(reshape([1,2,3,4],2,2))", "[[1, 2], [3, 4]]",
      "print(reshape([1,2,3],1,3))", "[[1, 2, 3]]",
      "print(reshape([1,2,3],3,1))", "[[1], [2], [3]]"),

    t("Broadcasting",
      "Broadcasting applies compatible operations across array dimensions.",
      "yi = xi + scalar",
      "Create numerical array|Add scalar|Return result",
      `import numpy as np

def add(a,x):
    return (np.array(a)+x).tolist()`,
      "print(add([1,2,3],10))", "[11, 12, 13]",
      "print(add([5,6],-1))", "[4, 5]",
      "print(add([0,1],0))", "[0, 1]"),

    t("NumPy Aggregation",
      "Aggregation summarizes multiple values.",
      "Sum = sum(xi)",
      "Create array|Apply aggregation|Return scalar",
      `import numpy as np

def aggregate(a):
    return int(np.sum(a))`,
      "print(aggregate([1,2,3]))", "6",
      "print(aggregate([[1,2],[3,4]]))", "10",
      "print(aggregate([]))", "0"),

    t("NumPy Matrix Operations",
      "NumPy implements efficient matrix multiplication.",
      "C = A @ B",
      "Create matrices|Apply matrix product|Convert result to list",
      `import numpy as np

def multiply(a,b):
    return (np.array(a)@np.array(b)).tolist()`,
      "print(multiply([[1,2]],[[3],[4]]))", "[[11]]",
      "print(multiply([[2]],[[5]]))", "[[10]]",
      "print(multiply([[1,0],[0,1]],[[3,4],[5,6]]))", "[[3, 4], [5, 6]]")
]);

// =====================================================
// CHAPTER 09 - PANDAS
// =====================================================

const chapter09 = chapter(9, "Pandas", [

    t("Pandas Series",
      "A Series is a one-dimensional labeled collection.",
      "Series = values + index",
      "Import pandas|Create Series|Read values",
      `import pandas as pd

def series(a):
    return pd.Series(a).tolist()`,
      "print(series([10,20,30]))", "[10, 20, 30]",
      "print(series(['A','B']))", "['A', 'B']",
      "print(series([5]))", "[5]"),

    t("DataFrame Creation",
      "A DataFrame stores tabular data with named columns.",
      "Shape = (rows, columns)",
      "Create column dictionary|Build DataFrame|Inspect dimensions",
      `import pandas as pd

def shape(data):
    return pd.DataFrame(data).shape`,
      "print(shape({'A':[1,2],'B':[3,4]}))", "(2, 2)",
      "print(shape({'Name':['A','B','C']}))", "(3, 1)",
      "print(shape({'A':[]}))", "(0, 1)"),

    t("Selecting Columns",
      "Columns can be selected using their names.",
      "Result = DataFrame[column]",
      "Create DataFrame|Select column|Convert to list",
      `import pandas as pd

def select(data,column):
    return pd.DataFrame(data)[column].tolist()`,
      "print(select({'A':[1,2],'B':[3,4]},'A'))", "[1, 2]",
      "print(select({'Name':['A','B']},'Name'))", "['A', 'B']",
      "print(select({'Marks':[90]},'Marks'))", "[90]"),

    t("Filtering Rows",
      "Boolean conditions select matching observations.",
      "Keep row if value >= threshold",
      "Create DataFrame|Build Boolean condition|Select matching rows",
      `import pandas as pd

def filter_rows(a,threshold):
    df=pd.DataFrame({'value':a})
    return df[df['value']>=threshold]['value'].tolist()`,
      "print(filter_rows([10,20,30],20))", "[20, 30]",
      "print(filter_rows([1,2,3],5))", "[]",
      "print(filter_rows([5,6],5))", "[5, 6]"),

    t("Group By Aggregation",
      "Group by summarizes observations within categories.",
      "Group sum = sum(values in group)",
      "Create groups|Aggregate values|Return group totals",
      `import pandas as pd

def group(labels,values):
    df=pd.DataFrame({'group':labels,'value':values})
    return df.groupby('group')['value'].sum().to_dict()`,
      "print(group(['A','A','B'],[1,2,3]))", "{'A': 3, 'B': 3}",
      "print(group(['X','Y'],[5,6]))", "{'X': 5, 'Y': 6}",
      "print(group(['A'],[10]))", "{'A': 10}"),

    t("Sorting DataFrames",
      "Sorting arranges rows according to column values.",
      "Order = ascending or descending",
      "Create DataFrame|Sort selected column|Return ordered values",
      `import pandas as pd

def sort(a):
    df=pd.DataFrame({'value':a})
    return df.sort_values('value')['value'].tolist()`,
      "print(sort([3,1,2]))", "[1, 2, 3]",
      "print(sort([5,-1,0]))", "[-1, 0, 5]",
      "print(sort([7]))", "[7]")
]);

// =====================================================
// CHAPTER 10 - DATA VISUALIZATION
// =====================================================

const plotSetup = `
import matplotlib
matplotlib.use("Agg")
import matplotlib.pyplot as plt
`;

const chapter10 = chapter(10, "Matplotlib and Seaborn", [

    t("Line Plot",
      "Line plots display changes across ordered observations.",
      "Points = (xi,yi)",
      "Create coordinates|Draw line|Inspect number of points",
      plotSetup + `
def plot(y):
    fig,ax=plt.subplots()
    line=ax.plot(y)[0]
    result=len(line.get_ydata())
    plt.close(fig)
    return result`,
      "print(plot([1,2,3]))", "3",
      "print(plot([5,2]))", "2",
      "print(plot([7]))", "1"),

    t("Bar Chart",
      "Bar charts compare values across categories.",
      "Bar height = category value",
      "Create categories|Draw bars|Count bars",
      plotSetup + `
def plot(a):
    fig,ax=plt.subplots()
    bars=ax.bar(range(len(a)),a)
    result=len(bars)
    plt.close(fig)
    return result`,
      "print(plot([10,20,30]))", "3",
      "print(plot([5,8]))", "2",
      "print(plot([9]))", "1"),

    t("Scatter Plot",
      "Scatter plots visualize relationships between numerical variables.",
      "Point = (x,y)",
      "Receive coordinates|Draw scatter points|Count observations",
      plotSetup + `
def plot(x,y):
    fig,ax=plt.subplots()
    points=ax.scatter(x,y)
    result=len(points.get_offsets())
    plt.close(fig)
    return result`,
      "print(plot([1,2,3],[2,4,6]))", "3",
      "print(plot([1,2],[5,3]))", "2",
      "print(plot([0],[0]))", "1"),

    t("Histogram",
      "Histograms group numerical values into intervals.",
      "Frequency = count of observations in bin",
      "Choose bin boundaries|Count observations|Display frequencies",
      `import numpy as np

def histogram(a,bins):
    return np.histogram(a,bins=bins)[0].tolist()`,
      "print(histogram([1,2,3,4],[0,3,5]))", "[2, 2]",
      "print(histogram([1,1,2],[0,2,3]))", "[2, 1]",
      "print(histogram([5],[0,10]))", "[1]"),

    t("Seaborn Heatmap",
      "Heatmaps represent matrix values using colors.",
      "Color intensity corresponds to value",
      "Create matrix|Draw heatmap|Inspect matrix dimensions",
      plotSetup + `
import seaborn as sns
import numpy as np

def heatmap(a):
    fig,ax=plt.subplots()
    sns.heatmap(a,ax=ax)
    plt.close(fig)
    return np.array(a).shape`,
      "print(heatmap([[1,2],[3,4]]))", "(2, 2)",
      "print(heatmap([[1,2,3]]))", "(1, 3)",
      "print(heatmap([[5]]))", "(1, 1)"),

    t("Box Plot Statistics",
      "Box plots summarize the distribution using quartiles.",
      "IQR = Q3-Q1",
      "Calculate first quartile|Calculate third quartile|Subtract",
      `import numpy as np

def iqr(a):
    return float(np.percentile(a,75)-np.percentile(a,25))`,
      "print(iqr([1,2,3,4,5]))", "2.0",
      "print(iqr([5,5,5]))", "0.0",
      "print(iqr([0,10]))", "5.0")
]);

// =====================================================
// CHAPTER 11 - DATA PREPROCESSING
// =====================================================

const chapter11 = chapter(11, "Data Cleaning and Preprocessing", [

    t("Missing Value Detection",
      "Missing observations must be identified before training.",
      "Missing count = sum(is_missing(x))",
      "Inspect observations|Identify missing values|Count missing entries",
      `import pandas as pd

def missing(a):
    return int(pd.Series(a).isna().sum())`,
      "print(missing([1,None,3]))", "1",
      "print(missing([None,None]))", "2",
      "print(missing([1,2]))", "0"),

    t("Mean Imputation",
      "Mean imputation replaces missing numerical values with observed mean.",
      "Missing value = mean(observed values)",
      "Calculate observed mean|Replace missing values|Return complete data",
      `import pandas as pd

def impute(a):
    s=pd.Series(a,dtype=float)
    return s.fillna(s.mean()).tolist()`,
      "print(impute([1,None,3]))", "[1.0, 2.0, 3.0]",
      "print(impute([2,None,6]))", "[2.0, 4.0, 6.0]",
      "print(impute([5,None]))", "[5.0, 5.0]"),

    t("Duplicate Removal",
      "Duplicate removal eliminates repeated records.",
      "Unique = distinct observations",
      "Read observations|Track previously seen values|Preserve first occurrences",
      `def unique(a):
    return list(dict.fromkeys(a))`,
      "print(unique([1,1,2,3]))", "[1, 2, 3]",
      "print(unique(['A','B','A']))", "['A', 'B']",
      "print(unique([]))", "[]"),

    t("Min Max Normalization",
      "Min-max scaling maps values into a fixed interval.",
      "x' = (x-min)/(max-min)",
      "Find minimum and maximum|Subtract minimum|Divide by range",
      `def normalize(a):
    low,high=min(a),max(a)
    return [round((x-low)/(high-low),3) if high!=low else 0.0 for x in a]`,
      "print(normalize([10,20,30]))", "[0.0, 0.5, 1.0]",
      "print(normalize([0,5,10]))", "[0.0, 0.5, 1.0]",
      "print(normalize([5,5]))", "[0.0, 0.0]"),

    t("Standardization",
      "Standardization centers and scales numerical features.",
      "z = (x-mu)/sigma",
      "Calculate mean|Calculate standard deviation|Transform each value",
      `from statistics import mean,pstdev

def standardize(a):
    m,s=mean(a),pstdev(a)
    return [round((x-m)/s,3) if s else 0.0 for x in a]`,
      "print(standardize([1,3]))", "[-1.0, 1.0]",
      "print(standardize([1,2,3]))", "[-1.225, 0.0, 1.225]",
      "print(standardize([5,5]))", "[0.0, 0.0]"),

    t("Outlier Detection",
      "IQR boundaries can identify unusually distant observations.",
      "Lower = Q1-1.5*IQR; Upper = Q3+1.5*IQR",
      "Calculate quartiles|Calculate boundaries|Identify values outside boundaries",
      `import numpy as np

def outliers(a):
    q1,q3=np.percentile(a,[25,75])
    iqr=q3-q1
    return [x for x in a if x<q1-1.5*iqr or x>q3+1.5*iqr]`,
      "print(outliers([1,2,3,4,100]))", "[100]",
      "print(outliers([1,2,3,4,5]))", "[]",
      "print(outliers([5,5,5,5,50]))", "[50]")
]);

// =====================================================
// CHAPTER 12 - FEATURE ENGINEERING
// =====================================================

const chapter12 = chapter(12, "Feature Engineering", [

    t("Label Encoding",
      "Label encoding maps categories to integer identifiers.",
      "Category -> integer",
      "Identify unique categories|Assign identifiers|Transform observations",
      `def encode(a):
    mapping={x:i for i,x in enumerate(sorted(set(a)))}
    return [mapping[x] for x in a]`,
      "print(encode(['Red','Blue','Red']))", "[1, 0, 1]",
      "print(encode(['B','A','C']))", "[1, 0, 2]",
      "print(encode(['X']))", "[0]"),

    t("One Hot Encoding",
      "One-hot encoding creates a binary feature for each category.",
      "Feature_j = 1 if category equals j else 0",
      "Find categories|Compare each observation|Build binary vectors",
      `def encode(a):
    categories=sorted(set(a))
    return [[int(x==c) for c in categories] for x in a]`,
      "print(encode(['A','B']))", "[[1, 0], [0, 1]]",
      "print(encode(['B','A','B']))", "[[0, 1], [1, 0], [0, 1]]",
      "print(encode(['X']))", "[[1]]"),

    t("Polynomial Features",
      "Polynomial features represent nonlinear relationships.",
      "Features = [x,x^2,x^3]",
      "Receive numerical input|Calculate powers|Return expanded features",
      `def polynomial(x):
    return [x,x**2,x**3]`,
      "print(polynomial(2))", "[2, 4, 8]",
      "print(polynomial(3))", "[3, 9, 27]",
      "print(polynomial(-2))", "[-2, 4, -8]"),

    t("Interaction Features",
      "Interaction features represent combined effects of variables.",
      "Interaction = x1*x2",
      "Receive features|Multiply them|Append interaction",
      `def interaction(a,b):
    return [a,b,a*b]`,
      "print(interaction(2,3))", "[2, 3, 6]",
      "print(interaction(5,0))", "[5, 0, 0]",
      "print(interaction(-2,4))", "[-2, 4, -8]"),

    t("Feature Selection by Variance",
      "Low-variance features may contain little useful variation.",
      "Keep feature if variance > threshold",
      "Calculate column variances|Compare threshold|Return selected indices",
      `import numpy as np

def select(a,threshold):
    return np.where(np.var(a,axis=0)>threshold)[0].tolist()`,
      "print(select([[1,5],[2,5],[3,5]],0))", "[0]",
      "print(select([[1,2],[1,2]],0))", "[]",
      "print(select([[1,2],[3,4]],0))", "[0, 1]"),

    t("Log Transformation",
      "Log transformations can reduce the influence of large positive values.",
      "x' = ln(1+x)",
      "Receive nonnegative values|Apply log1p|Round results",
      `import math

def transform(a):
    return [round(math.log1p(x),3) for x in a]`,
      "print(transform([0,1]))", "[0.0, 0.693]",
      "print(transform([9]))", "[2.303]",
      "print(transform([99]))", "[4.605]")
], "Intermediate");

// =====================================================
// CHAPTER 13 - MACHINE LEARNING FUNDAMENTALS
// =====================================================

const chapter13 = chapter(13, "Machine Learning Fundamentals", [

    t("Supervised Learning",
      "Supervised learning trains models using labeled observations.",
      "Training data = (X,y)",
      "Receive features and labels|Pair observations|Return training records",
      `def dataset(x,y):
    return list(zip(x,y))`,
      "print(dataset([1,2],[0,1]))", "[(1, 0), (2, 1)]",
      "print(dataset([10,20],[20,40]))", "[(10, 20), (20, 40)]",
      "print(dataset([],[]))", "[]"),

    t("Unsupervised Learning",
      "Unsupervised learning discovers structure without target labels.",
      "Cluster = nearest center",
      "Receive observation|Compare distances to centers|Choose nearest cluster",
      `def cluster(x,centers):
    return min(range(len(centers)),key=lambda i:abs(x-centers[i]))`,
      "print(cluster(2,[0,10]))", "0",
      "print(cluster(8,[0,10]))", "1",
      "print(cluster(20,[0,10,20]))", "2"),

    t("Reinforcement Learning",
      "Reinforcement learning updates decisions using rewards.",
      "Q = Q + alpha*(r + gamma*maxQnext-Q)",
      "Observe reward|Estimate future value|Update action value",
      `def update(q,r,next_q,alpha,gamma):
    return round(q+alpha*(r+gamma*next_q-q),3)`,
      "print(update(0,10,0,0.5,0.9))", "5.0",
      "print(update(2,2,0,0.5,0.9))", "2.0",
      "print(update(0,0,10,0.5,0.8))", "4.0"),

    t("Training and Testing Split",
      "Separate data partitions support training and evaluation.",
      "Train size = floor(n*ratio)",
      "Choose split ratio|Calculate boundary|Separate observations",
      `def split(a,ratio):
    i=int(len(a)*ratio)
    return a[:i],a[i:]`,
      "print(split([1,2,3,4],0.75))", "([1, 2, 3], [4])",
      "print(split([1,2,3,4],0.5))", "([1, 2], [3, 4])",
      "print(split([1,2],0.5))", "([1], [2])"),

    t("Underfitting and Overfitting",
      "Training and validation scores help diagnose model fit.",
      "Generalization gap = train score - validation score",
      "Compare both scores|Measure gap|Identify illustrative fit condition",
      `def diagnose(train,test):
    if train<0.6 and test<0.6:
        return "Possible underfitting"
    if train-test>0.2:
        return "Possible overfitting"
    return "Small generalization gap"`,
      "print(diagnose(0.4,0.3))", "Possible underfitting",
      "print(diagnose(0.99,0.5))", "Possible overfitting",
      "print(diagnose(0.9,0.85))", "Small generalization gap"),

    t("Baseline Model",
      "A regression baseline can predict the mean training target.",
      "Prediction = mean(y_train)",
      "Receive training targets|Calculate mean|Repeat mean for predictions",
      `def baseline(y,n):
    return [sum(y)/len(y)]*n`,
      "print(baseline([10,20,30],2))", "[20.0, 20.0]",
      "print(baseline([2,4],1))", "[3.0]",
      "print(baseline([5],3))", "[5.0, 5.0, 5.0]")
]);

// =====================================================
// CHAPTER 14 - LINEAR REGRESSION
// =====================================================

const regression = `
def fit(x,y):
    mx=sum(x)/len(x)
    my=sum(y)/len(y)
    m=sum((a-mx)*(b-my) for a,b in zip(x,y))/sum((a-mx)**2 for a in x)
    b=my-m*mx
    return round(m,4),round(b,4)
`;

const chapter14 = chapter(14, "Linear Regression", [

    t("Linear Prediction",
      "Linear regression estimates a continuous target.",
      "y_hat = wx+b",
      "Receive input|Multiply by weight|Add bias",
      `def predict(x,w,b):
    return w*x+b`,
      "print(predict(5,2,1))", "11",
      "print(predict(3,4,0))", "12",
      "print(predict(0,2,7))", "7"),

    t("Ordinary Least Squares",
      "OLS estimates coefficients by minimizing squared residuals.",
      "w = sum((x-xmean)*(y-ymean))/sum((x-xmean)^2)",
      "Calculate means|Calculate slope|Calculate intercept",
      regression,
      "print(fit([1,2,3],[2,4,6]))", "(2.0, 0.0)",
      "print(fit([1,2,3],[3,5,7]))", "(2.0, 1.0)",
      "print(fit([1,2,3],[5,5,5]))", "(0.0, 5.0)"),

    t("Mean Squared Error",
      "MSE penalizes squared prediction errors.",
      "MSE = sum((y-y_hat)^2)/n",
      "Calculate residuals|Square residuals|Average",
      `def mse(y,p):
    return sum((a-b)**2 for a,b in zip(y,p))/len(y)`,
      "print(mse([1,2],[1,2]))", "0.0",
      "print(mse([1,2],[2,3]))", "1.0",
      "print(mse([0,0],[2,2]))", "4.0"),

    t("Mean Absolute Error",
      "MAE measures average absolute prediction error.",
      "MAE = sum(abs(y-y_hat))/n",
      "Calculate residuals|Take absolute values|Average",
      `def mae(y,p):
    return sum(abs(a-b) for a,b in zip(y,p))/len(y)`,
      "print(mae([1,2],[1,2]))", "0.0",
      "print(mae([1,2],[3,2]))", "1.0",
      "print(mae([0,0],[4,2]))", "3.0"),

    t("Multiple Linear Regression",
      "Multiple regression uses more than one input feature.",
      "y_hat = w1*x1 + ... + wn*xn + b",
      "Receive feature vector|Calculate weighted sum|Add bias",
      `def predict(x,w,b):
    return sum(a*c for a,c in zip(x,w))+b`,
      "print(predict([2,3],[4,5],1))", "24",
      "print(predict([1,1],[2,3],0))", "5",
      "print(predict([0,0],[5,6],7))", "7"),

    t("Scikit Learn Linear Regression",
      "Scikit-learn provides an implementation of least-squares regression.",
      "Minimize sum((y-y_hat)^2)",
      "Create training data|Fit model|Predict new input",
      `from sklearn.linear_model import LinearRegression

def predict(x,y,test):
    model=LinearRegression()
    model.fit([[a] for a in x],y)
    return round(float(model.predict([[test]])[0]),3)`,
      "print(predict([1,2,3],[2,4,6],4))", "8.0",
      "print(predict([1,2,3],[3,5,7],4))", "9.0",
      "print(predict([1,2,3],[5,5,5],10))", "5.0")
], "Intermediate");

// =====================================================
// CHAPTER 15 - LOGISTIC REGRESSION
// =====================================================

const chapter15 = chapter(15, "Logistic Regression", [

    t("Sigmoid Function",
      "Sigmoid maps real numbers into probabilities between zero and one.",
      "sigma(z) = 1/(1+exp(-z))",
      "Receive logit|Calculate exponential|Return probability",
      `import math

def sigmoid(z):
    return round(1/(1+math.exp(-z)),4)`,
      "print(sigmoid(0))", "0.5",
      "print(sigmoid(2))", "0.8808",
      "print(sigmoid(-2))", "0.1192"),

    t("Probability Threshold",
      "A probability threshold converts scores into class labels.",
      "Class = 1 if p >= threshold",
      "Receive probability|Compare threshold|Return binary class",
      `def classify(p,threshold=0.5):
    return int(p>=threshold)`,
      "print(classify(0.8))", "1",
      "print(classify(0.2))", "0",
      "print(classify(0.5))", "1"),

    t("Log Odds",
      "Log odds transform probabilities into real-valued logits.",
      "logit(p) = ln(p/(1-p))",
      "Calculate odds|Take natural logarithm|Return logit",
      `import math

def logit(p):
    return round(math.log(p/(1-p)),4)`,
      "print(logit(0.5))", "0.0",
      "print(logit(0.8))", "1.3863",
      "print(logit(0.2))", "-1.3863"),

    t("Binary Cross Entropy",
      "Binary cross entropy measures probability prediction loss.",
      "L = -[y*ln(p)+(1-y)*ln(1-p)]",
      "Receive actual class|Calculate log probability loss|Return loss",
      `import math

def loss(y,p):
    return round(-(y*math.log(p)+(1-y)*math.log(1-p)),4)`,
      "print(loss(1,0.9))", "0.1054",
      "print(loss(1,0.5))", "0.6931",
      "print(loss(0,0.1))", "0.1054"),

    t("Logistic Prediction",
      "Logistic regression applies sigmoid to a linear score.",
      "p = sigmoid(wx+b)",
      "Calculate linear score|Apply sigmoid|Threshold probability",
      `import math

def predict(x,w,b):
    p=1/(1+math.exp(-(w*x+b)))
    return int(p>=0.5)`,
      "print(predict(3,2,-2))", "1",
      "print(predict(0,2,-2))", "0",
      "print(predict(1,2,-2))", "1"),

    t("Scikit Learn Logistic Regression",
      "LogisticRegression learns coefficients for classification.",
      "Minimize regularized logistic loss",
      "Create labeled samples|Fit classifier|Predict class",
      `from sklearn.linear_model import LogisticRegression

def predict(test):
    model=LogisticRegression()
    model.fit([[0],[1],[8],[9]],[0,0,1,1])
    return int(model.predict([[test]])[0])`,
      "print(predict(0))", "0",
      "print(predict(9))", "1",
      "print(predict(8))", "1")
], "Intermediate");

// =====================================================
// CHAPTER 16 - K NEAREST NEIGHBORS
// =====================================================

const chapter16 = chapter(16, "K Nearest Neighbors", [

    t("Distance Measurement",
      "KNN compares observations using a distance metric.",
      "d = sqrt(sum((xi-yi)^2))",
      "Subtract features|Square differences|Take square root",
      `import math

def distance(a,b):
    return round(math.dist(a,b),3)`,
      "print(distance([0,0],[3,4]))", "5.0",
      "print(distance([1],[5]))", "4.0",
      "print(distance([2,2],[2,2]))", "0.0"),

    t("Nearest Neighbor",
      "The nearest neighbor has the smallest distance to the query.",
      "Neighbor = argmin(distance)",
      "Compare all observations|Find minimum distance|Return nearest value",
      `def nearest(a,x):
    return min(a,key=lambda v:abs(v-x))`,
      "print(nearest([1,5,10],6))", "5",
      "print(nearest([1,5,10],9))", "10",
      "print(nearest([1],7))", "1"),

    t("K Nearest Values",
      "KNN selects the k observations with the smallest distances.",
      "Neighbors = first k sorted distances",
      "Calculate distances|Sort observations|Select k values",
      `def neighbors(a,x,k):
    return sorted(a,key=lambda v:abs(v-x))[:k]`,
      "print(neighbors([1,5,10],6,2))", "[5, 10]",
      "print(neighbors([1,2,3],1,2))", "[1, 2]",
      "print(neighbors([5,8],7,1))", "[8]"),

    t("Majority Voting",
      "Classification uses the most frequent neighbor label.",
      "Class = mode(neighbor labels)",
      "Count labels|Compare frequencies|Return majority label",
      `from collections import Counter

def vote(labels):
    return Counter(labels).most_common(1)[0][0]`,
      "print(vote([1,1,0]))", "1",
      "print(vote(['A','B','B']))", "B",
      "print(vote([0]))", "0"),

    t("KNN Classification",
      "KNN predicts a class using nearby labeled samples.",
      "Prediction = majority vote of k nearest labels",
      "Sort samples by distance|Select neighbors|Vote",
      `from collections import Counter

def knn(x,y,test,k):
    pairs=sorted(zip(x,y),key=lambda p:abs(p[0]-test))
    return Counter(label for _,label in pairs[:k]).most_common(1)[0][0]`,
      "print(knn([0,1,9,10],[0,0,1,1],1,3))", "0",
      "print(knn([0,1,9,10],[0,0,1,1],9,3))", "1",
      "print(knn([1,5],[0,1],5,1))", "1"),

    t("KNN Regression",
      "KNN regression averages neighboring target values.",
      "y_hat = sum(neighbor targets)/k",
      "Find nearest observations|Read their targets|Calculate average",
      `from sklearn.neighbors import KNeighborsRegressor

def predict(test,k):
    model=KNeighborsRegressor(n_neighbors=k)
    model.fit([[0],[2],[10]],[0,4,20])
    return float(model.predict([[test]])[0])`,
      "print(predict(0,1))", "0.0",
      "print(predict(1,2))", "2.0",
      "print(predict(10,1))", "20.0")
], "Intermediate");

// =====================================================
// CHAPTER 17 - NAIVE BAYES
// =====================================================

const chapter17 = chapter(17, "Naive Bayes", [

    t("Class Prior",
      "Class prior estimates the probability of a class before observing features.",
      "P(C) = count(C)/n",
      "Count observations|Count selected class|Divide",
      `def prior(y,c):
    return y.count(c)/len(y)`,
      "print(prior([0,1,1,0],1))", "0.5",
      "print(prior([1,1,0,1],1))", "0.75",
      "print(prior([0,0],1))", "0.0"),

    t("Class Likelihood",
      "Likelihood measures the probability of evidence given a class.",
      "P(x|C) = matching count / class count",
      "Select observations of class|Count matching evidence|Divide",
      `def likelihood(x,y,value,c):
    selected=[a for a,b in zip(x,y) if b==c]
    return selected.count(value)/len(selected)`,
      "print(likelihood([1,0,1],[1,1,0],1,1))", "0.5",
      "print(likelihood([1,1,0],[1,1,0],1,1))", "1.0",
      "print(likelihood([0,0],[1,1],1,1))", "0.0"),

    t("Naive Independence",
      "Naive Bayes assumes conditional independence of features.",
      "P(X|C) = product(P(xi|C))",
      "Receive feature likelihoods|Multiply probabilities|Return joint estimate",
      `import math

def joint(values):
    return round(math.prod(values),4)`,
      "print(joint([0.5,0.5]))", "0.25",
      "print(joint([0.2,0.5]))", "0.1",
      "print(joint([1,0.8]))", "0.8"),

    t("Laplace Smoothing",
      "Laplace smoothing avoids zero probability estimates.",
      "P = (count+1)/(total+k)",
      "Add one to count|Add category count to denominator|Divide",
      `def smooth(count,total,k):
    return round((count+1)/(total+k),4)`,
      "print(smooth(0,8,2))", "0.1",
      "print(smooth(3,8,2))", "0.4",
      "print(smooth(1,2,2))", "0.5"),

    t("Gaussian Naive Bayes",
      "Gaussian Naive Bayes models continuous features using normal distributions.",
      "p(x|C) = exp(-(x-mu)^2/(2*variance))/sqrt(2*pi*variance)",
      "Fit class distributions|Calculate class likelihoods|Predict class",
      `from sklearn.naive_bayes import GaussianNB

def predict(x):
    model=GaussianNB()
    model.fit([[0],[1],[9],[10]],[0,0,1,1])
    return int(model.predict([[x]])[0])`,
      "print(predict(0))", "0",
      "print(predict(10))", "1",
      "print(predict(8))", "1"),

    t("Multinomial Naive Bayes",
      "Multinomial Naive Bayes is commonly used with count features.",
      "Score(C) = log prior + sum(xi*log P(feature_i|C))",
      "Create count vectors|Train classifier|Predict new count vector",
      `from sklearn.naive_bayes import MultinomialNB

def predict(x):
    model=MultinomialNB()
    model.fit([[5,0],[4,1],[0,5],[1,4]],[0,0,1,1])
    return int(model.predict([x])[0])`,
      "print(predict([5,0]))", "0",
      "print(predict([0,5]))", "1",
      "print(predict([1,4]))", "1")
], "Intermediate");

// =====================================================
// CHAPTER 18 - DECISION TREES
// =====================================================

const entropyCode = `
import math
from collections import Counter

def entropy(y):
    n=len(y)
    return -sum((c/n)*math.log2(c/n) for c in Counter(y).values())
`;

const chapter18 = chapter(18, "Decision Trees", [

    t("Entropy",
      "Entropy measures uncertainty in class labels.",
      "H = -sum(pi*log2(pi))",
      "Count classes|Calculate class probabilities|Calculate entropy",
      entropyCode,
      "print(round(entropy([0,1]),3))", "1.0",
      "print(round(entropy([1,1]),3))", "-0.0",
      "print(round(entropy([0,0,1,1]),3))", "1.0"),

    t("Gini Impurity",
      "Gini impurity measures class mixture.",
      "Gini = 1-sum(pi^2)",
      "Count class labels|Square probabilities|Subtract sum from one",
      `from collections import Counter

def gini(y):
    return round(1-sum((c/len(y))**2 for c in Counter(y).values()),3)`,
      "print(gini([0,1]))", "0.5",
      "print(gini([1,1]))", "0.0",
      "print(gini([0,0,1,1]))", "0.5"),

    t("Information Gain",
      "Information gain measures reduction in entropy after splitting.",
      "IG = H(parent)-weighted H(children)",
      "Calculate parent entropy|Calculate weighted child entropy|Subtract",
      entropyCode + `
def gain(parent,left,right):
    n=len(parent)
    return round(entropy(parent)-len(left)/n*entropy(left)-len(right)/n*entropy(right),3)`,
      "print(gain([0,0,1,1],[0,0],[1,1]))", "1.0",
      "print(gain([0,1,0,1],[0,1],[0,1]))", "0.0",
      "print(gain([1,1],[1],[1]))", "0.0"),

    t("Decision Stump",
      "A decision stump is a tree with a single decision split.",
      "Class = 1 if x >= threshold",
      "Receive feature|Compare threshold|Choose leaf label",
      `def stump(x,threshold):
    return int(x>=threshold)`,
      "print(stump(8,5))", "1",
      "print(stump(2,5))", "0",
      "print(stump(5,5))", "1"),

    t("Decision Tree Classification",
      "Decision trees learn feature thresholds for classification.",
      "Choose split minimizing impurity",
      "Create training samples|Fit tree|Predict class",
      `from sklearn.tree import DecisionTreeClassifier

def predict(x):
    model=DecisionTreeClassifier(random_state=42)
    model.fit([[0],[1],[8],[9]],[0,0,1,1])
    return int(model.predict([[x]])[0])`,
      "print(predict(0))", "0",
      "print(predict(9))", "1",
      "print(predict(8))", "1"),

    t("Decision Tree Regression",
      "Regression trees predict numerical targets from leaf statistics.",
      "Leaf prediction = mean(targets in leaf)",
      "Train regression tree|Find matching leaf|Return prediction",
      `from sklearn.tree import DecisionTreeRegressor

def predict(x):
    model=DecisionTreeRegressor(random_state=42)
    model.fit([[0],[1],[8],[9]],[2,2,10,10])
    return float(model.predict([[x]])[0])`,
      "print(predict(0))", "2.0",
      "print(predict(9))", "10.0",
      "print(predict(8))", "10.0")
], "Intermediate");

// =====================================================
// CHAPTER 19 - ENSEMBLE LEARNING
// =====================================================

const chapter19 = chapter(19, "Random Forest and Ensembles", [

    t("Hard Voting",
      "Hard voting combines class predictions from multiple models.",
      "Prediction = mode(model predictions)",
      "Collect predictions|Count votes|Choose majority",
      `from collections import Counter

def vote(a):
    return Counter(a).most_common(1)[0][0]`,
      "print(vote([1,0,1]))", "1",
      "print(vote([0,0,1]))", "0",
      "print(vote(['A','A','B']))", "A"),

    t("Soft Voting",
      "Soft voting averages predicted class probabilities.",
      "p = sum(pi)/m",
      "Collect probabilities|Calculate average|Return ensemble probability",
      `def vote(a):
    return round(sum(a)/len(a),3)`,
      "print(vote([0.8,0.6]))", "0.7",
      "print(vote([0.2,0.4]))", "0.3",
      "print(vote([1,0]))", "0.5"),

    t("Bootstrap Sampling",
      "Bootstrap sampling draws observations with replacement.",
      "Sample size = n",
      "Receive data|Sample with replacement|Inspect sample size",
      `import random

def bootstrap(a,n):
    rng=random.Random(42)
    return len(rng.choices(a,k=n))`,
      "print(bootstrap([1,2,3],3))", "3",
      "print(bootstrap([1,2],5))", "5",
      "print(bootstrap([7],1))", "1"),

    t("Random Forest Classification",
      "Random forests combine multiple randomized decision trees.",
      "Class = argmax(average class probability)",
      "Train multiple trees|Collect class probabilities|Choose predicted class",
      `from sklearn.ensemble import RandomForestClassifier

def predict(x):
    model=RandomForestClassifier(n_estimators=30,random_state=42)
    model.fit([[0],[1],[2],[8],[9],[10]],[0,0,0,1,1,1])
    return int(model.predict([[x]])[0])`,
      "print(predict(0))", "0",
      "print(predict(10))", "1",
      "print(predict(9))", "1"),

    t("Random Forest Regression",
      "Regression forests average predictions from individual trees.",
      "y_hat = sum(tree predictions)/m",
      "Train regression trees|Collect predictions|Calculate mean",
      `from sklearn.ensemble import RandomForestRegressor

def predict(value):
    model=RandomForestRegressor(n_estimators=10,random_state=42)
    model.fit([[0],[1],[2]],[value,value,value])
    return float(model.predict([[1]])[0])`,
      "print(predict(10))", "10.0",
      "print(predict(5))", "5.0",
      "print(predict(0))", "0.0"),

    t("Boosting Update",
      "Gradient boosting adds scaled weak-model predictions.",
      "Fnew = Fold + learning_rate*h(x)",
      "Receive existing prediction|Scale weak learner output|Update prediction",
      `def boost(old,weak,rate):
    return round(old+rate*weak,3)`,
      "print(boost(10,2,0.5))", "11.0",
      "print(boost(5,-2,0.5))", "4.0",
      "print(boost(0,10,0.1))", "1.0")
], "Advanced");

// =====================================================
// CHAPTER 20 - SUPPORT VECTOR MACHINES
// =====================================================

const chapter20 = chapter(20, "Support Vector Machines", [

    t("Separating Hyperplane",
      "A hyperplane separates observations using a linear score.",
      "w dot x + b = 0",
      "Calculate dot product|Add bias|Determine side of hyperplane",
      `def score(x,w,b):
    return sum(a*c for a,c in zip(x,w))+b`,
      "print(score([2,3],[1,1],-4))", "1",
      "print(score([1,1],[1,1],-4))", "-2",
      "print(score([2,2],[1,1],-4))", "0"),

    t("Geometric Margin",
      "The geometric margin measures distance from the decision boundary.",
      "Distance = abs(w dot x+b)/||w||",
      "Calculate linear score|Calculate weight norm|Divide",
      `import math

def margin(x,w,b):
    return round(abs(sum(a*c for a,c in zip(x,w))+b)/math.sqrt(sum(c*c for c in w)),3)`,
      "print(margin([3],[2],0))", "3.0",
      "print(margin([1],[2],-2))", "0.0",
      "print(margin([5],[1],-2))", "3.0"),

    t("Hinge Loss",
      "Hinge loss penalizes incorrect or insufficient-margin predictions.",
      "L = max(0,1-y*f(x))",
      "Receive label -1 or +1|Calculate signed score|Apply hinge function",
      `def hinge(y,f):
    return max(0,1-y*f)`,
      "print(hinge(1,2))", "0",
      "print(hinge(1,-1))", "2",
      "print(hinge(-1,-2))", "0"),

    t("Linear Kernel",
      "A linear kernel calculates the inner product of feature vectors.",
      "K(x,z) = x dot z",
      "Multiply matching features|Sum products|Return similarity",
      `def kernel(a,b):
    return sum(x*y for x,y in zip(a,b))`,
      "print(kernel([1,2],[3,4]))", "11",
      "print(kernel([1,0],[0,1]))", "0",
      "print(kernel([2],[3]))", "6"),

    t("RBF Kernel",
      "The RBF kernel measures similarity based on squared distance.",
      "K(x,z) = exp(-gamma*||x-z||^2)",
      "Calculate squared distance|Scale by gamma|Apply exponential",
      `import math

def rbf(a,b,gamma):
    return round(math.exp(-gamma*sum((x-y)**2 for x,y in zip(a,b))),4)`,
      "print(rbf([1],[1],1))", "1.0",
      "print(rbf([0],[1],1))", "0.3679",
      "print(rbf([0],[2],0.5))", "0.1353"),

    t("SVM Classification",
      "Support vector classifiers learn a separating decision boundary.",
      "Minimize regularized hinge-loss objective",
      "Create training observations|Fit linear SVM|Predict class",
      `from sklearn.svm import SVC

def predict(x):
    model=SVC(kernel='linear')
    model.fit([[0],[1],[8],[9]],[0,0,1,1])
    return int(model.predict([[x]])[0])`,
      "print(predict(0))", "0",
      "print(predict(9))", "1",
      "print(predict(8))", "1")
], "Advanced");

// =====================================================
// CHAPTER 21 - CLUSTERING
// =====================================================

const chapter21 = chapter(21, "K Means and Clustering", [

    t("Cluster Assignment",
      "K-means assigns each observation to its nearest center.",
      "Cluster = argmin(||x-center||^2)",
      "Compare centers|Calculate distances|Return nearest center index",
      `def assign(x,centers):
    return min(range(len(centers)),key=lambda i:(x-centers[i])**2)`,
      "print(assign(2,[0,10]))", "0",
      "print(assign(8,[0,10]))", "1",
      "print(assign(5,[0,5,10]))", "1"),

    t("Centroid Calculation",
      "A centroid is the mean position of cluster observations.",
      "Centroid = sum(xi)/n",
      "Collect cluster members|Add values|Divide by count",
      `def centroid(a):
    return sum(a)/len(a)`,
      "print(centroid([1,2,3]))", "2.0",
      "print(centroid([10,20]))", "15.0",
      "print(centroid([5]))", "5.0"),

    t("Within Cluster Sum of Squares",
      "WCSS measures squared distances from cluster centers.",
      "WCSS = sum((xi-center)^2)",
      "Calculate distances|Square distances|Sum values",
      `def wcss(a,c):
    return sum((x-c)**2 for x in a)`,
      "print(wcss([1,2,3],2))", "2",
      "print(wcss([5,5],5))", "0",
      "print(wcss([0,4],2))", "8"),

    t("K Means Clustering",
      "K-means alternates between cluster assignment and centroid updates.",
      "Minimize within-cluster squared distances",
      "Initialize centers|Assign observations|Update centers until convergence",
      `from sklearn.cluster import KMeans

def centers(a,k):
    model=KMeans(n_clusters=k,n_init=10,random_state=42)
    model.fit([[x] for x in a])
    return sorted(round(float(c[0]),3) for c in model.cluster_centers_)`,
      "print(centers([0,2,10,12],2))", "[1.0, 11.0]",
      "print(centers([1,2,3],1))", "[2.0]",
      "print(centers([0,10],2))", "[0.0, 10.0]"),

    t("Hierarchical Clustering",
      "Agglomerative clustering merges groups according to linkage distances.",
      "Merge closest clusters",
      "Create singleton clusters|Merge nearby groups|Count final clusters",
      `from sklearn.cluster import AgglomerativeClustering

def count(a,k):
    labels=AgglomerativeClustering(n_clusters=k).fit_predict([[x] for x in a])
    return len(set(labels))`,
      "print(count([0,1,10,11],2))", "2",
      "print(count([1,2,3],1))", "1",
      "print(count([1,2,3],3))", "3"),

    t("DBSCAN",
      "DBSCAN discovers dense regions and identifies noise observations.",
      "Core point has at least min_samples neighbors within eps",
      "Find nearby observations|Expand dense regions|Identify noise",
      `from sklearn.cluster import DBSCAN

def noise(a,eps):
    labels=DBSCAN(eps=eps,min_samples=2).fit_predict([[x] for x in a])
    return int(sum(labels==-1))`,
      "print(noise([0,0.1,10],0.5))", "1",
      "print(noise([0,0.1,0.2],0.5))", "0",
      "print(noise([0,5,10],0.5))", "3")
], "Advanced");

// =====================================================
// CHAPTER 22 - PCA AND LDA
// =====================================================

const chapter22 = chapter(22, "PCA and LDA", [

    t("Data Centering",
      "Centering subtracts each feature mean.",
      "Xcentered = X-mu",
      "Calculate column means|Subtract means|Return centered matrix",
      `import numpy as np

def center(a):
    x=np.array(a,dtype=float)
    return (x-x.mean(axis=0)).tolist()`,
      "print(center([[1,2],[3,4]]))", "[[-1.0, -1.0], [1.0, 1.0]]",
      "print(center([[5],[5]]))", "[[0.0], [0.0]]",
      "print(center([[0],[2]]))", "[[-1.0], [1.0]]"),

    t("Covariance Matrix",
      "Covariance describes how numerical features vary together.",
      "Cov(X,Y) = sum((xi-mx)*(yi-my))/(n-1)",
      "Center features|Multiply deviations|Divide by n-1",
      `import numpy as np

def covariance(a):
    return np.cov(a,rowvar=False).tolist()`,
      "print(covariance([[1,2],[3,4]]))", "[[2.0, 2.0], [2.0, 2.0]]",
      "print(covariance([[1,3],[3,1]]))", "[[2.0, -2.0], [-2.0, 2.0]]",
      "print(covariance([[5,5],[5,5]]))", "[[0.0, 0.0], [0.0, 0.0]]"),

    t("Eigenvalues",
      "Eigenvalues describe scaling along eigenvector directions.",
      "A*v = lambda*v",
      "Create symmetric matrix|Calculate eigenvalues|Sort results",
      `import numpy as np

def eigenvalues(a):
    return np.round(np.linalg.eigvalsh(a),3).tolist()`,
      "print(eigenvalues([[2,0],[0,3]]))", "[2.0, 3.0]",
      "print(eigenvalues([[1,0],[0,1]]))", "[1.0, 1.0]",
      "print(eigenvalues([[0,0],[0,0]]))", "[0.0, 0.0]"),

    t("Principal Component Analysis",
      "PCA projects data onto directions of maximum variance.",
      "Z = Xcentered * W",
      "Center data|Find principal directions|Project onto selected components",
      `from sklearn.decomposition import PCA

def reduce(a,k):
    return PCA(n_components=k).fit_transform(a).shape`,
      "print(reduce([[1,2],[2,4],[3,6]],1))", "(3, 1)",
      "print(reduce([[1,2],[2,1],[3,4]],2))", "(3, 2)",
      "print(reduce([[0,1],[1,0]],1))", "(2, 1)"),

    t("Explained Variance Ratio",
      "Explained variance ratio measures variance retained by a component.",
      "Ratio_i = eigenvalue_i/sum(eigenvalues)",
      "Receive eigenvalues|Calculate total variance|Calculate ratios",
      `def ratio(a):
    return [round(x/sum(a),3) for x in a]`,
      "print(ratio([8,2]))", "[0.8, 0.2]",
      "print(ratio([5,5]))", "[0.5, 0.5]",
      "print(ratio([10]))", "[1.0]"),

    t("Linear Discriminant Analysis",
      "LDA finds directions that separate labeled classes.",
      "Maximize between-class scatter / within-class scatter",
      "Receive labeled features|Estimate class separation|Project observations",
      `from sklearn.discriminant_analysis import LinearDiscriminantAnalysis

def reduce(k):
    x=[[0,0],[1,0],[0,1],[5,5],[6,5],[5,6]]
    y=[0,0,0,1,1,1]
    model=LinearDiscriminantAnalysis(n_components=k)
    return model.fit_transform(x,y).shape`,
      "print(reduce(1))", "(6, 1)",
      "print(reduce(None))", "(6, 1)",
      "print(reduce(1)[1])", "1")
], "Advanced");

// =====================================================
// CHAPTER 23 - MODEL EVALUATION
// =====================================================

const chapter23 = chapter(23, "Model Evaluation and Validation", [

    t("Confusion Matrix",
      "A confusion matrix counts correct and incorrect classifications.",
      "Matrix = [[TN,FP],[FN,TP]]",
      "Compare actual and predicted labels|Count outcomes|Build matrix",
      `from sklearn.metrics import confusion_matrix

def matrix(y,p):
    return confusion_matrix(y,p,labels=[0,1]).tolist()`,
      "print(matrix([0,1],[0,1]))", "[[1, 0], [0, 1]]",
      "print(matrix([0,1],[1,0]))", "[[0, 1], [1, 0]]",
      "print(matrix([1,1],[1,0]))", "[[0, 0], [1, 1]]"),

    t("Accuracy",
      "Accuracy measures the proportion of correct predictions.",
      "Accuracy = (TP+TN)/(TP+TN+FP+FN)",
      "Compare predictions|Count correct results|Divide by total",
      `from sklearn.metrics import accuracy_score

def score(y,p):
    return float(accuracy_score(y,p))`,
      "print(score([0,1],[0,1]))", "1.0",
      "print(score([0,1],[1,1]))", "0.5",
      "print(score([0,1],[1,0]))", "0.0"),

    t("Precision",
      "Precision measures correctness among predicted positive observations.",
      "Precision = TP/(TP+FP)",
      "Count true positives|Count predicted positives|Calculate ratio",
      `from sklearn.metrics import precision_score

def score(y,p):
    return float(precision_score(y,p,zero_division=0))`,
      "print(score([0,1],[1,1]))", "0.5",
      "print(score([0,1],[0,1]))", "1.0",
      "print(score([0,1],[0,0]))", "0.0"),

    t("Recall",
      "Recall measures the proportion of actual positives detected.",
      "Recall = TP/(TP+FN)",
      "Count true positives|Count actual positives|Calculate ratio",
      `from sklearn.metrics import recall_score

def score(y,p):
    return float(recall_score(y,p,zero_division=0))`,
      "print(score([1,1],[1,0]))", "0.5",
      "print(score([0,1],[0,1]))", "1.0",
      "print(score([1,1],[0,0]))", "0.0"),

    t("F1 Score",
      "F1 is the harmonic mean of precision and recall.",
      "F1 = 2*precision*recall/(precision+recall)",
      "Calculate precision|Calculate recall|Combine using harmonic mean",
      `from sklearn.metrics import f1_score

def score(y,p):
    return round(float(f1_score(y,p,zero_division=0)),4)`,
      "print(score([0,1],[0,1]))", "1.0",
      "print(score([1,1],[1,0]))", "0.6667",
      "print(score([1,1],[0,0]))", "0.0"),

    t("K Fold Cross Validation",
      "K-fold validation rotates training and validation partitions.",
      "Mean score = sum(fold scores)/k",
      "Split observations into folds|Rotate validation fold|Count folds",
      `from sklearn.model_selection import KFold

def folds(n,k):
    return len(list(KFold(n_splits=k).split(range(n))))`,
      "print(folds(10,5))", "5",
      "print(folds(6,3))", "3",
      "print(folds(4,2))", "2")
], "Intermediate");

// =====================================================
// CHAPTER 24 - GRADIENT DESCENT
// =====================================================

const chapter24 = chapter(24, "Gradient Descent and Optimization", [

    t("Derivative",
      "A derivative measures local rate of change.",
      "For f(x)=x^2, f'(x)=2x",
      "Receive input|Apply derivative rule|Return slope",
      `def derivative(x):
    return 2*x`,
      "print(derivative(3))", "6",
      "print(derivative(-2))", "-4",
      "print(derivative(0))", "0"),

    t("Gradient Descent Update",
      "Gradient descent moves parameters opposite to the gradient.",
      "w_new = w_old-alpha*gradient",
      "Receive parameter|Calculate update|Subtract update",
      `def update(w,g,alpha):
    return round(w-alpha*g,4)`,
      "print(update(5,2,0.1))", "4.8",
      "print(update(1,-2,0.5))", "2.0",
      "print(update(5,0,0.1))", "5.0"),

    t("Learning Rate",
      "Learning rate controls the magnitude of parameter updates.",
      "Update size = alpha*gradient",
      "Receive gradient|Choose learning rate|Calculate update magnitude",
      `def change(g,alpha):
    return round(abs(g*alpha),4)`,
      "print(change(10,0.1))", "1.0",
      "print(change(10,0.01))", "0.1",
      "print(change(10,0.5))", "5.0"),

    t("Batch Gradient Descent",
      "Batch gradient descent uses all observations for one update.",
      "Gradient = mean(individual gradients)",
      "Calculate individual gradients|Average gradients|Update parameter",
      `def update(w,gradients,alpha):
    return round(w-alpha*sum(gradients)/len(gradients),3)`,
      "print(update(5,[2,4],0.1))", "4.7",
      "print(update(5,[1,-1],0.1))", "5.0",
      "print(update(2,[2,2],0.5))", "1.0"),

    t("Stochastic Gradient Descent",
      "SGD updates parameters using individual observations.",
      "w = w-alpha*gradient_i",
      "Select observation|Calculate gradient|Update immediately",
      `def sgd(w,gradients,alpha):
    for g in gradients:
        w-=alpha*g
    return round(w,3)`,
      "print(sgd(5,[1,2],0.1))", "4.7",
      "print(sgd(2,[2,2],0.5))", "0.0",
      "print(sgd(5,[0],0.1))", "5.0"),

    t("Gradient Descent Convergence",
      "Repeated updates can minimize a differentiable objective.",
      "For f(w)=w^2, w = w-2*alpha*w",
      "Initialize parameter|Calculate gradient|Repeat updates",
      `def optimize(w,alpha,epochs):
    for _ in range(epochs):
        w-=alpha*2*w
    return round(w,4)`,
      "print(optimize(8,0.25,3))", "1.0",
      "print(optimize(10,0.5,1))", "0.0",
      "print(optimize(4,0.25,2))", "1.0")
], "Intermediate");

// =====================================================
// CHAPTER 25 - PERCEPTRON AND NEURAL NETWORKS
// =====================================================

const chapter25 = chapter(25, "Perceptron and Neural Networks", [

    t("Artificial Neuron",
      "An artificial neuron combines weighted inputs and a bias.",
      "z = sum(wi*xi)+b",
      "Multiply inputs by weights|Add products|Add bias",
      `def neuron(x,w,b):
    return sum(a*c for a,c in zip(x,w))+b`,
      "print(neuron([1,2],[3,4],1))", "12",
      "print(neuron([0,0],[3,4],5))", "5",
      "print(neuron([2],[3],-1))", "5"),

    t("Step Activation",
      "A step activation converts a numerical score into a binary output.",
      "f(z) = 1 if z>=0 else 0",
      "Calculate score|Compare with zero|Return binary output",
      `def step(z):
    return int(z>=0)`,
      "print(step(5))", "1",
      "print(step(-3))", "0",
      "print(step(0))", "1"),

    t("ReLU Activation",
      "ReLU passes positive values and replaces negative values with zero.",
      "ReLU(x) = max(0,x)",
      "Receive score|Compare with zero|Return maximum",
      `def relu(x):
    return max(0,x)`,
      "print(relu(5))", "5",
      "print(relu(-5))", "0",
      "print(relu(0))", "0"),

    t("Perceptron AND Gate",
      "A perceptron can represent linearly separable logical functions.",
      "Output = step(x1+x2-1.5)",
      "Calculate weighted sum|Subtract bias|Apply step activation",
      `def gate(a,b):
    return int(a+b-1.5>=0)`,
      "print(gate(1,1))", "1",
      "print(gate(1,0))", "0",
      "print(gate(0,0))", "0"),

    t("Perceptron Learning Rule",
      "Perceptron learning adjusts weights after prediction errors.",
      "w_new = w+alpha*(y-y_hat)*x",
      "Calculate prediction error|Scale by learning rate and input|Update weight",
      `def update(w,x,y,p,alpha):
    return round(w+alpha*(y-p)*x,3)`,
      "print(update(0,2,1,0,0.5))", "1.0",
      "print(update(1,2,0,1,0.5))", "0.0",
      "print(update(2,5,1,1,0.1))", "2.0"),

    t("Perceptron XOR Limitation",
      "A single linear threshold neuron cannot represent all XOR cases.",
      "XOR is not linearly separable",
      "Calculate XOR target|Compare linear AND prediction|Identify mismatch",
      `def compare(a,b):
    target=a^b
    prediction=int(a+b>=2)
    return target,prediction`,
      "print(compare(0,1))", "(1, 0)",
      "print(compare(1,0))", "(1, 0)",
      "print(compare(1,1))", "(0, 1)")
], "Intermediate");

// =====================================================
// CHAPTER 26 - MULTILAYER PERCEPTRON
// =====================================================

const chapter26 = chapter(26, "Multilayer Perceptron and Deep Learning", [

    t("Hidden Layer",
      "Hidden layers transform inputs into intermediate representations.",
      "h = ReLU(Wx+b)",
      "Calculate each neuron score|Apply activation|Return hidden features",
      `def hidden(x,weights,biases):
    return [max(0,sum(a*b for a,b in zip(x,w))+c)
            for w,c in zip(weights,biases)]`,
      "print(hidden([1,2],[[1,1],[2,1]],[0,0]))", "[3, 4]",
      "print(hidden([1],[[-1]],[0]))", "[0]",
      "print(hidden([2],[[3]],[1]))", "[7]"),

    t("Forward Propagation",
      "Forward propagation computes outputs through successive layers.",
      "Output = W2*activation(W1*x+b1)+b2",
      "Calculate hidden activation|Apply output weights|Return prediction",
      `def forward(x,w1,b1,w2,b2):
    h=max(0,x*w1+b1)
    return h*w2+b2`,
      "print(forward(2,3,0,2,1))", "13",
      "print(forward(-2,3,0,2,1))", "1",
      "print(forward(1,1,1,2,0))", "4"),

    t("MLP XOR Solution",
      "Multiple nonlinear neurons can represent XOR.",
      "XOR = ReLU(a-b)+ReLU(b-a)",
      "Calculate two hidden activations|Add activations|Return XOR output",
      `def xor(a,b):
    return max(0,a-b)+max(0,b-a)`,
      "print(xor(0,1))", "1",
      "print(xor(1,0))", "1",
      "print(xor(1,1))", "0"),

    t("Softmax Activation",
      "Softmax converts logits into a normalized probability distribution.",
      "p_i = exp(zi)/sum(exp(zj))",
      "Subtract maximum for stability|Calculate exponentials|Normalize",
      `import math

def softmax(a):
    m=max(a)
    values=[math.exp(x-m) for x in a]
    return [round(x/sum(values),4) for x in values]`,
      "print(softmax([0,0]))", "[0.5, 0.5]",
      "print(softmax([1,2]))", "[0.2689, 0.7311]",
      "print(softmax([5]))", "[1.0]"),

    t("Backpropagation",
      "Backpropagation applies the chain rule to compute gradients.",
      "For y=wx and L=(y-t)^2, dL/dw=2*(y-t)*x",
      "Calculate prediction|Calculate loss derivative|Apply chain rule",
      `def gradient(w,x,target):
    y=w*x
    return 2*(y-target)*x`,
      "print(gradient(2,3,5))", "6",
      "print(gradient(2,3,6))", "0",
      "print(gradient(1,2,4))", "-8"),

    t("Neural Network Parameter Count",
      "Dense layers contain weights and bias parameters.",
      "Parameters = inputs*outputs+outputs",
      "Count input features|Count output neurons|Add weights and biases",
      `def parameters(inputs,outputs):
    return inputs*outputs+outputs`,
      "print(parameters(3,4))", "16",
      "print(parameters(10,5))", "55",
      "print(parameters(1,1))", "2")
], "Advanced");

// =====================================================
// CHAPTER 27 - PYTORCH
// =====================================================

const chapter27 = chapter(27, "PyTorch and Training Loops", [

    t("PyTorch Tensors",
      "Tensors represent multidimensional numerical data.",
      "Tensor shape = dimensions",
      "Import torch|Create tensor|Convert tensor to list",
      `import torch

def tensor(a):
    return torch.tensor(a).tolist()`,
      "print(tensor([1,2,3]))", "[1, 2, 3]",
      "print(tensor([[1,2],[3,4]]))", "[[1, 2], [3, 4]]",
      "print(tensor([5]))", "[5]"),

    t("Tensor Operations",
      "PyTorch supports elementwise numerical operations.",
      "C = A+B",
      "Create tensors|Add corresponding values|Return result",
      `import torch

def add(a,b):
    return (torch.tensor(a)+torch.tensor(b)).tolist()`,
      "print(add([1,2],[3,4]))", "[4, 6]",
      "print(add([5],[2]))", "[7]",
      "print(add([-1,1],[1,-1]))", "[0, 0]"),

    t("Automatic Differentiation",
      "Autograd calculates derivatives through computational graphs.",
      "For y=x^2, dy/dx=2x",
      "Create tensor requiring gradient|Calculate output|Call backward",
      `import torch

def gradient(value):
    x=torch.tensor(float(value),requires_grad=True)
    y=x*x
    y.backward()
    return x.grad.item()`,
      "print(gradient(3))", "6.0",
      "print(gradient(-2))", "-4.0",
      "print(gradient(0))", "0.0"),

    t("Linear Layer",
      "A linear layer performs an affine transformation.",
      "y = Wx+b",
      "Create linear layer|Set known parameters|Run forward pass",
      `import torch
from torch import nn

def predict(x):
    layer=nn.Linear(1,1)
    with torch.no_grad():
        layer.weight.fill_(2)
        layer.bias.fill_(1)
    return layer(torch.tensor([[float(x)]])).item()`,
      "print(predict(3))", "7.0",
      "print(predict(0))", "1.0",
      "print(predict(-2))", "-3.0"),

    t("Loss Functions",
      "Loss functions measure prediction error during training.",
      "MSE = mean((prediction-target)^2)",
      "Create predictions and targets|Apply MSE loss|Return scalar",
      `import torch
from torch import nn

def loss(a,b):
    return nn.MSELoss()(torch.tensor(a,dtype=torch.float32),
                        torch.tensor(b,dtype=torch.float32)).item()`,
      "print(loss([1,2],[1,2]))", "0.0",
      "print(loss([1,2],[2,3]))", "1.0",
      "print(loss([0,0],[2,2]))", "4.0"),

    t("PyTorch Training Loop",
      "A training loop performs forward, backward and optimization steps.",
      "w_new = w-learning_rate*dL/dw",
      "Clear gradients|Calculate prediction and loss|Backpropagate and update",
      `import torch

def train(start,epochs,lr):
    w=torch.tensor(float(start),requires_grad=True)
    optimizer=torch.optim.SGD([w],lr=lr)
    for _ in range(epochs):
        optimizer.zero_grad()
        loss=w*w
        loss.backward()
        optimizer.step()
    return round(w.item(),4)`,
      "print(train(8,3,0.25))", "1.0",
      "print(train(10,1,0.5))", "0.0",
      "print(train(4,2,0.25))", "1.0")
], "Advanced");

// =====================================================
// CHAPTER 28 - CNN AND RNN
// =====================================================

const chapter28 = chapter(28, "CNN and RNN", [

    t("Convolution Operation",
      "Convolutional layers commonly compute local cross-correlation.",
      "Output = sum(window*kernel)",
      "Select local window|Multiply by kernel|Sum products",
      `def convolution(a,k):
    return [sum(x*y for x,y in zip(a[i:i+len(k)],k))
            for i in range(len(a)-len(k)+1)]`,
      "print(convolution([1,2,3],[1,1]))", "[3, 5]",
      "print(convolution([1,3,5],[1,-1]))", "[-2, -2]",
      "print(convolution([2,4],[2]))", "[4, 8]"),

    t("Convolution Output Size",
      "Kernel size, padding and stride determine output dimensions.",
      "Output = floor((N+2P-K)/S)+1",
      "Receive input size|Apply padding and kernel size|Divide by stride",
      `def size(n,k,p,s):
    return (n+2*p-k)//s+1`,
      "print(size(28,3,0,1))", "26",
      "print(size(28,3,1,1))", "28",
      "print(size(32,2,0,2))", "16"),

    t("Max Pooling",
      "Max pooling summarizes local regions using maximum values.",
      "Output_i = max(window_i)",
      "Select pooling window|Find maximum|Move by window size",
      `def pool(a,k):
    return [max(a[i:i+k]) for i in range(0,len(a)-k+1,k)]`,
      "print(pool([1,5,2,4],2))", "[5, 4]",
      "print(pool([3,2,8,1],2))", "[3, 8]",
      "print(pool([1,2,3],3))", "[3]"),

    t("Average Pooling",
      "Average pooling summarizes local regions using their mean.",
      "Output_i = sum(window_i)/k",
      "Select local region|Calculate average|Move to next region",
      `def pool(a,k):
    return [sum(a[i:i+k])/k for i in range(0,len(a)-k+1,k)]`,
      "print(pool([2,4,6,8],2))", "[3.0, 7.0]",
      "print(pool([1,3],2))", "[2.0]",
      "print(pool([5],1))", "[5.0]"),

    t("Recurrent State",
      "A recurrent model updates hidden state using previous state and input.",
      "h_t = tanh(w*x_t+u*h_(t-1)+b)",
      "Receive current input|Combine with previous state|Apply activation",
      `import math

def state(x,h,w,u,b):
    return round(math.tanh(w*x+u*h+b),4)`,
      "print(state(0,0,1,1,0))", "0.0",
      "print(state(1,0,1,1,0))", "0.7616",
      "print(state(-1,0,1,1,0))", "-0.7616"),

    t("PyTorch RNN Output Shape",
      "An RNN processes sequences and returns hidden representations.",
      "Output shape = (batch,sequence,hidden_size)",
      "Create RNN layer|Create input sequence|Inspect output dimensions",
      `import torch
from torch import nn

def shape(batch,seq,hidden):
    model=nn.RNN(2,hidden,batch_first=True)
    output,_=model(torch.zeros(batch,seq,2))
    return tuple(output.shape)`,
      "print(shape(1,3,4))", "(1, 3, 4)",
      "print(shape(2,5,3))", "(2, 5, 3)",
      "print(shape(1,1,2))", "(1, 1, 2)")
], "Advanced");

// =====================================================
// CHAPTER 29 - NLP AND GENERATIVE AI
// =====================================================

const chapter29 = chapter(29, "NLP Transformers and Generative AI", [

    t("Tokenization",
      "Tokenization divides text into smaller processing units.",
      "Tokens = tokenize(text)",
      "Receive text|Normalize case|Split into words",
      `def tokenize(text):
    return text.lower().split()`,
      "print(tokenize('Hello World'))", "['hello', 'world']",
      "print(tokenize('AI and ML'))", "['ai', 'and', 'ml']",
      "print(tokenize(''))", "[]"),

    t("Bag of Words",
      "Bag-of-words represents text using token frequencies.",
      "Feature_i = count(token_i)",
      "Tokenize document|Count tokens|Return frequency dictionary",
      `from collections import Counter

def bow(text):
    return dict(Counter(text.lower().split()))`,
      "print(bow('AI ML AI'))", "{'ai': 2, 'ml': 1}",
      "print(bow('hello hello'))", "{'hello': 2}",
      "print(bow(''))", "{}"),

    t("TF IDF",
      "TF-IDF weights terms by local frequency and corpus rarity.",
      "TF-IDF = TF*ln(N/DF)",
      "Calculate term frequency|Calculate inverse document frequency|Multiply",
      `import math

def tfidf(tf,n,df):
    return round(tf*math.log(n/df),4)`,
      "print(tfidf(1,10,10))", "0.0",
      "print(tfidf(1,10,1))", "2.3026",
      "print(tfidf(2,10,5))", "1.3863"),

    t("Cosine Similarity",
      "Cosine similarity compares vector directions.",
      "cos(theta) = dot(a,b)/(||a||*||b||)",
      "Calculate dot product|Calculate vector norms|Normalize similarity",
      `import math

def cosine(a,b):
    dot=sum(x*y for x,y in zip(a,b))
    return round(dot/(math.sqrt(sum(x*x for x in a))*math.sqrt(sum(y*y for y in b))),4)`,
      "print(cosine([1,0],[1,0]))", "1.0",
      "print(cosine([1,0],[0,1]))", "0.0",
      "print(cosine([1,0],[-1,0]))", "-1.0"),

    t("Transformer Attention",
      "Attention combines value vectors using query-key similarity weights.",
      "Attention(Q,K,V) = softmax(QK^T/sqrt(dk))*V",
      "Calculate similarity scores|Normalize with softmax|Calculate weighted values",
      `import math

def attention(scores,values):
    m=max(scores)
    e=[math.exp(s-m) for s in scores]
    weights=[x/sum(e) for x in e]
    return round(sum(w*v for w,v in zip(weights,values)),4)`,
      "print(attention([0,0],[10,20]))", "15.0",
      "print(attention([0],[7]))", "7.0",
      "print(attention([1,1],[2,4]))", "3.0"),

    t("Next Token Prediction",
      "Language models estimate probabilities for possible next tokens.",
      "Greedy token = argmax(P(token|context))",
      "Receive illustrative token probabilities|Compare probabilities|Select highest probability token",
      `def next_token(probabilities):
    return max(probabilities,key=probabilities.get)`,
      "print(next_token({'Python':0.8,'Java':0.2}))", "Python",
      "print(next_token({'AI':0.3,'ML':0.7}))", "ML",
      "print(next_token({'End':1.0}))", "End")
], "Advanced");

// =====================================================
// CHAPTER 30 - MINI PROJECTS
// =====================================================

const chapter30 = chapter(30, "AI ML Mini Projects and Interview Questions", [

    t("Student Marks Prediction",
      "A regression model can demonstrate prediction from study-related features using synthetic data.",
      "Predicted marks = w*x+b",
      "Create illustrative training data|Train linear regression|Predict a new observation",
      `from sklearn.linear_model import LinearRegression

def predict(hours):
    model=LinearRegression()
    model.fit([[1],[2],[3],[4]],[20,40,60,80])
    return round(float(model.predict([[hours]])[0]),2)`,
      "print(predict(2))", "40.0",
      "print(predict(3))", "60.0",
      "print(predict(5))", "100.0"),

    t("House Price Prediction",
      "Regression can estimate prices from numerical features using synthetic data.",
      "Price = area*coefficient+intercept",
      "Create sample areas and prices|Fit regression model|Predict illustrative price",
      `from sklearn.linear_model import LinearRegression

def predict(area):
    model=LinearRegression()
    model.fit([[100],[200],[300]],[1000,2000,3000])
    return round(float(model.predict([[area]])[0]),2)`,
      "print(predict(150))", "1500.0",
      "print(predict(250))", "2500.0",
      "print(predict(400))", "4000.0"),

    t("Spam Classification Demo",
      "A text classifier can distinguish simple synthetic message categories.",
      "Class = argmax(P(C|text))",
      "Convert text into counts|Train Naive Bayes|Predict message category",
      `from sklearn.feature_extraction.text import CountVectorizer
from sklearn.naive_bayes import MultinomialNB

def predict(text):
    messages=['offer prize','free offer','class notes','study notes']
    labels=['Spam','Spam','Normal','Normal']
    vectorizer=CountVectorizer()
    x=vectorizer.fit_transform(messages)
    model=MultinomialNB().fit(x,labels)
    return str(model.predict(vectorizer.transform([text]))[0])`,
      "print(predict('free offer'))", "Spam",
      "print(predict('study notes'))", "Normal",
      "print(predict('class notes'))", "Normal"),

    t("Movie Recommendation Demo",
      "Content-based recommendation compares feature vectors.",
      "Similarity = cosine(user,item)",
      "Create preference vector|Calculate item similarities|Recommend closest match",
      `import math

def recommend(user,items):
    def score(v):
        return sum(a*b for a,b in zip(user,v))/(math.sqrt(sum(a*a for a in user))*math.sqrt(sum(b*b for b in v)))
    return max(items,key=lambda name:score(items[name]))`,
      "print(recommend([1,0],{'Action':[1,0],'Comedy':[0,1]}))", "Action",
      "print(recommend([0,1],{'Action':[1,0],'Comedy':[0,1]}))", "Comedy",
      "print(recommend([1,1],{'Mixed':[1,1],'Action':[1,0]}))", "Mixed"),

    t("Customer Segmentation Demo",
      "Clustering can group synthetic observations with similar characteristics.",
      "Minimize distance to cluster centers",
      "Create numerical observations|Fit K-means|Inspect cluster centers",
      `from sklearn.cluster import KMeans

def segment(a,k):
    model=KMeans(n_clusters=k,n_init=10,random_state=42)
    model.fit([[x] for x in a])
    return sorted(round(float(x[0]),2) for x in model.cluster_centers_)`,
      "print(segment([10,20,100,110],2))", "[15.0, 105.0]",
      "print(segment([1,2,3],1))", "[2.0]",
      "print(segment([5,15],2))", "[5.0, 15.0]"),

    t("Rule Based Study Assistant",
      "A simple educational assistant can map recognized questions to prepared explanations.",
      "Response = knowledge_base.get(intent)",
      "Normalize question|Match known topic|Return stored explanation",
      `def assistant(question):
    knowledge={
        'ai':'Artificial Intelligence',
        'ml':'Machine Learning',
        'cnn':'Convolutional Neural Network',
        'rnn':'Recurrent Neural Network'
    }
    return knowledge.get(question.lower().strip(),'Topic not found')`,
      "print(assistant('AI'))", "Artificial Intelligence",
      "print(assistant('ML'))", "Machine Learning",
      "print(assistant('CNN'))", "Convolutional Neural Network")
], "Advanced");

// =====================================================
// EXPORT ALL 30 CHAPTERS
// =====================================================

export const aimlLessons = [
    ...chapter01,
    ...chapter02,
    ...chapter03,
    ...chapter04,
    ...chapter05,
    ...chapter06,
    ...chapter07,
    ...chapter08,
    ...chapter09,
    ...chapter10,
    ...chapter11,
    ...chapter12,
    ...chapter13,
    ...chapter14,
    ...chapter15,
    ...chapter16,
    ...chapter17,
    ...chapter18,
    ...chapter19,
    ...chapter20,
    ...chapter21,
    ...chapter22,
    ...chapter23,
    ...chapter24,
    ...chapter25,
    ...chapter26,
    ...chapter27,
    ...chapter28,
    ...chapter29,
    ...chapter30
];

export const aimlChapters = [
    ...new Set(
        aimlLessons.map(lesson => lesson.category)
    )
];

export const aimlStatistics = {
    chapters: aimlChapters.length,

    lessons: aimlLessons.length,

    examples: aimlLessons.reduce(
        (total, lesson) => total + lesson.examples.length,
        0
    ),

    duplicateIds:
        aimlLessons.length -
        new Set(
            aimlLessons.map(lesson => lesson.id)
        ).size
};

if (
    aimlStatistics.chapters !== 30 ||
    aimlStatistics.lessons !== 180 ||
    aimlStatistics.examples < 540 ||
    aimlStatistics.duplicateIds !== 0
) {
    throw new Error("AI ML library validation failed.");
}
