
/* ==========================================
   CODEBOOK - AI ML COMPATIBILITY MODULE
   Python + NumPy + SciPy
========================================== */

import { aimlLessons } from "./all-chapters.js";

const alternatives = {};

function register(id, title, formula, program, cases) {
    alternatives[id] = cases.map(([input, output], index) => ({
        operator: `Compatible ${index + 1}`,
        title: `${title} - Compatible Example ${index + 1}`,
        explanation: `Implementation of ${title} without Scikit-learn or PyTorch.`,
        formula,
        syntax: input,
        code: `${program.trim()}\n\n${input}`,
        output: String(output),
        working: `Principle: ${formula}\n\n1. Prepare input data.\n2. Apply the mathematical algorithm.\n3. Return the calculated result.`,
        mistake: "Check input dimensions and numerical values.",
        practice: "Change the input values and observe the result."
    }));
}

// 1. LINEAR REGRESSION

register(
    "aiml-14-6",
    "NumPy Linear Regression",
    "y = wx + b",
    `
import numpy as np

def predict(x, y, test):
    w, b = np.polyfit(x, y, 1)
    return round(float(w * test + b), 3)
`,
    [
        ["print(predict([1,2,3],[2,4,6],4))", "8.0"],
        ["print(predict([1,2,3],[3,5,7],4))", "9.0"],
        ["print(predict([1,2,3],[5,5,5],10))", "5.0"]
    ]
);

// 2. LOGISTIC REGRESSION

register(
    "aiml-15-6",
    "NumPy Logistic Regression",
    "p = 1 / (1 + exp(-z))",
    `
import numpy as np

def predict(test):
    x = np.array([0,1,8,9], dtype=float) / 10
    y = np.array([0,0,1,1], dtype=float)

    w, b = 0.0, 0.0

    for _ in range(2000):
        p = 1 / (1 + np.exp(-(w*x+b)))
        w -= 0.1 * np.mean((p-y)*x)
        b -= 0.1 * np.mean(p-y)

    p = 1 / (1 + np.exp(-(w*test/10+b)))
    return int(p >= 0.5)
`,
    [
        ["print(predict(0))", "0"],
        ["print(predict(9))", "1"],
        ["print(predict(8))", "1"]
    ]
);

// 3. KNN REGRESSION

register(
    "aiml-16-6",
    "Python KNN Regression",
    "Prediction = mean of nearest targets",
    `
def predict(test, k):
    data = [(0,0),(2,4),(10,20)]

    nearest = sorted(
        data,
        key=lambda item: abs(item[0]-test)
    )[:k]

    return sum(y for x,y in nearest) / k
`,
    [
        ["print(predict(0,1))", "0.0"],
        ["print(predict(1,2))", "2.0"],
        ["print(predict(10,1))", "20.0"]
    ]
);

// 4. GAUSSIAN NAIVE BAYES

register(
    "aiml-17-5",
    "NumPy Gaussian Naive Bayes",
    "Score = log(prior) + log(likelihood)",
    `
import numpy as np

def predict(test):
    groups = [
        np.array([0,1]),
        np.array([9,10])
    ]

    scores = []

    for group in groups:
        mean = group.mean()
        var = group.var() + 1e-9

        score = (
            np.log(0.5)
            - 0.5*np.log(2*np.pi*var)
            - (test-mean)**2/(2*var)
        )

        scores.append(score)

    return int(np.argmax(scores))
`,
    [
        ["print(predict(0))", "0"],
        ["print(predict(10))", "1"],
        ["print(predict(8))", "1"]
    ]
);

// 5. MULTINOMIAL NAIVE BAYES

register(
    "aiml-17-6",
    "NumPy Multinomial Naive Bayes",
    "Score = log(prior) + sum(x * log(probability))",
    `
import numpy as np

def predict(x):
    counts = np.array([[9,1],[1,9]], dtype=float)
    counts += 1

    probabilities = counts / counts.sum(
        axis=1, keepdims=True
    )

    scores = np.log(0.5) + np.log(probabilities) @ x

    return int(np.argmax(scores))
`,
    [
        ["print(predict([5,0]))", "0"],
        ["print(predict([0,5]))", "1"],
        ["print(predict([1,4]))", "1"]
    ]
);

// 6. DECISION TREE CLASSIFICATION

register(
    "aiml-18-5",
    "Python Decision Stump Classifier",
    "Choose threshold minimizing Gini impurity",
    `
from collections import Counter

def gini(y):
    return 1-sum(
        (n/len(y))**2
        for n in Counter(y).values()
    )

def predict(test):
    x = [0,1,8,9]
    y = [0,0,1,1]

    thresholds = [
        (a+b)/2 for a,b in zip(x,x[1:])
    ]

    def split(t):
        left = [b for a,b in zip(x,y) if a<=t]
        right = [b for a,b in zip(x,y) if a>t]
        return left,right

    def cost(t):
        left,right = split(t)
        return (
            len(left)*gini(left)
            + len(right)*gini(right)
        ) / len(y)

    threshold = min(thresholds,key=cost)
    left,right = split(threshold)

    labels = left if test<=threshold else right
    return Counter(labels).most_common(1)[0][0]
`,
    [
        ["print(predict(0))", "0"],
        ["print(predict(9))", "1"],
        ["print(predict(8))", "1"]
    ]
);

// 7. DECISION TREE REGRESSION

register(
    "aiml-18-6",
    "Python Regression Stump",
    "Leaf prediction = mean of target values",
    `
def predict(test):
    x = [0,1,8,9]
    y = [2,2,10,10]

    thresholds = [
        (a+b)/2 for a,b in zip(x,x[1:])
    ]

    def split(t):
        return (
            [b for a,b in zip(x,y) if a<=t],
            [b for a,b in zip(x,y) if a>t]
        )

    def error(group):
        mean = sum(group)/len(group)
        return sum((v-mean)**2 for v in group)

    threshold = min(
        thresholds,
        key=lambda t: sum(error(g) for g in split(t))
    )

    left,right = split(threshold)
    group = left if test<=threshold else right

    return sum(group)/len(group)
`,
    [
        ["print(predict(0))", "2.0"],
        ["print(predict(9))", "10.0"],
        ["print(predict(8))", "10.0"]
    ]
);

// 8. LINEAR SVM

register(
    "aiml-20-6",
    "NumPy Linear SVM",
    "Loss = max(0, 1-y*f(x))",
    `
import numpy as np

def predict(test):
    x = np.array([0,1,8,9], dtype=float)
    y = np.array([-1,-1,1,1])

    x = (x-4.5)/4.5
    w,b = 0.0,0.0

    for _ in range(500):
        margin = y*(w*x+b)
        active = margin < 1

        dw = 0.02*w - np.mean(
            np.where(active,y*x,0)
        )

        db = -np.mean(
            np.where(active,y,0)
        )

        w -= 0.1*dw
        b -= 0.1*db

    return int(w*((test-4.5)/4.5)+b >= 0)
`,
    [
        ["print(predict(0))", "0"],
        ["print(predict(9))", "1"],
        ["print(predict(8))", "1"]
    ]
);

// 9. K-MEANS CLUSTERING

const kmeansProgram = `
import numpy as np

def centers(a,k):
    x = np.array(a,dtype=float)

    c = np.linspace(x.min(),x.max(),k)

    for _ in range(100):
        labels = np.argmin(
            abs(x[:,None]-c[None,:]),
            axis=1
        )

        new = np.array([
            x[labels==i].mean()
            if np.any(labels==i)
            else c[i]
            for i in range(k)
        ])

        if np.allclose(c,new):
            c = new
            break

        c = new

    return sorted(
        round(float(v),3) for v in c
    )
`;

register(
    "aiml-21-4",
    "NumPy K-Means",
    "Minimize within-cluster squared distances",
    kmeansProgram,
    [
        ["print(centers([0,2,10,12],2))", "[1.0, 11.0]"],
        ["print(centers([1,2,3],1))", "[2.0]"],
        ["print(centers([0,10],2))", "[0.0, 10.0]"]
    ]
);

// 10. HIERARCHICAL CLUSTERING

register(
    "aiml-21-5",
    "SciPy Hierarchical Clustering",
    "Merge clusters using linkage distance",
    `
from scipy.cluster.hierarchy import linkage, cut_tree

def count(a,k):
    z = linkage([[x] for x in a],method="ward")
    labels = cut_tree(z,n_clusters=k).ravel()
    return len(set(labels))
`,
    [
        ["print(count([0,1,10,11],2))", "2"],
        ["print(count([1,2,3],1))", "1"],
        ["print(count([1,2,3],3))", "3"]
    ]
);

// 11. PCA

register(
    "aiml-22-4",
    "NumPy Principal Component Analysis",
    "Z = centered X multiplied by principal directions",
    `
import numpy as np

def reduce(a,k):
    x = np.array(a,dtype=float)
    x = x-x.mean(axis=0)

    covariance = np.cov(x,rowvar=False)
    values,vectors = np.linalg.eigh(covariance)

    order = np.argsort(values)[::-1]
    components = vectors[:,order[:k]]

    transformed = x @ components
    return transformed.shape
`,
    [
        ["print(reduce([[1,2],[2,4],[3,6]],1))", "(3, 1)"],
        ["print(reduce([[1,2],[2,1],[3,4]],2))", "(3, 2)"],
        ["print(reduce([[0,1],[1,0]],1))", "(2, 1)"]
    ]
);

// 12. CONFUSION MATRIX

register(
    "aiml-23-1",
    "Python Confusion Matrix",
    "Matrix = [[TN,FP],[FN,TP]]",
    `
def matrix(y,p):
    result = [[0,0],[0,0]]

    for actual,predicted in zip(y,p):
        result[actual][predicted] += 1

    return result
`,
    [
        ["print(matrix([0,1],[0,1]))", "[[1, 0], [0, 1]]"],
        ["print(matrix([0,1],[1,0]))", "[[0, 1], [1, 0]]"],
        ["print(matrix([1,1],[1,0]))", "[[0, 0], [1, 1]]"]
    ]
);

// 13. ACCURACY

register(
    "aiml-23-2",
    "Python Accuracy",
    "Accuracy = correct / total",
    `
def score(y,p):
    return sum(a==b for a,b in zip(y,p))/len(y)
`,
    [
        ["print(score([0,1],[0,1]))", "1.0"],
        ["print(score([0,1],[1,1]))", "0.5"],
        ["print(score([0,1],[1,0]))", "0.0"]
    ]
);

// 14. PRECISION

register(
    "aiml-23-3",
    "Python Precision",
    "Precision = TP / (TP+FP)",
    `
def score(y,p):
    tp = sum(a==1 and b==1 for a,b in zip(y,p))
    positive = sum(b==1 for b in p)

    return tp/positive if positive else 0.0
`,
    [
        ["print(score([0,1],[1,1]))", "0.5"],
        ["print(score([0,1],[0,1]))", "1.0"],
        ["print(score([0,1],[0,0]))", "0.0"]
    ]
);

// 15. RECALL

register(
    "aiml-23-4",
    "Python Recall",
    "Recall = TP / (TP+FN)",
    `
def score(y,p):
    tp = sum(a==1 and b==1 for a,b in zip(y,p))
    positive = sum(a==1 for a in y)

    return tp/positive if positive else 0.0
`,
    [
        ["print(score([1,1],[1,0]))", "0.5"],
        ["print(score([0,1],[0,1]))", "1.0"],
        ["print(score([1,1],[0,0]))", "0.0"]
    ]
);

// 16. F1 SCORE

register(
    "aiml-23-5",
    "Python F1 Score",
    "F1 = 2TP / (2TP+FP+FN)",
    `
def score(y,p):
    tp = sum(a==1 and b==1 for a,b in zip(y,p))
    fp = sum(a==0 and b==1 for a,b in zip(y,p))
    fn = sum(a==1 and b==0 for a,b in zip(y,p))

    denominator = 2*tp+fp+fn

    return round(2*tp/denominator,4) if denominator else 0.0
`,
    [
        ["print(score([0,1],[0,1]))", "1.0"],
        ["print(score([1,1],[1,0]))", "0.6667"],
        ["print(score([1,1],[0,0]))", "0.0"]
    ]
);

// 17. NUMPY TENSORS

register(
    "aiml-27-1",
    "NumPy Multidimensional Arrays",
    "Array shape = dimensions",
    `
import numpy as np

def tensor(a):
    return np.array(a).tolist()
`,
    [
        ["print(tensor([1,2,3]))", "[1, 2, 3]"],
        ["print(tensor([[1,2],[3,4]]))", "[[1, 2], [3, 4]]"],
        ["print(tensor([5]))", "[5]"]
    ]
);

// 18. TENSOR ADDITION ALTERNATIVE

register(
    "aiml-27-2",
    "NumPy Array Addition",
    "C = A+B",
    `
import numpy as np

def add(a,b):
    return (np.array(a)+np.array(b)).tolist()
`,
    [
        ["print(add([1,2],[3,4]))", "[4, 6]"],
        ["print(add([5],[2]))", "[7]"],
        ["print(add([-1,1],[1,-1]))", "[0, 0]"]
    ]
);

// 19. MANUAL DIFFERENTIATION

register(
    "aiml-27-3",
    "Manual Gradient Calculation",
    "dy/dx = 2x for y=x^2",
    `
def gradient(x):
    return float(2*x)
`,
    [
        ["print(gradient(3))", "6.0"],
        ["print(gradient(-2))", "-4.0"],
        ["print(gradient(0))", "0.0"]
    ]
);

// 20. LINEAR LAYER

register(
    "aiml-27-4",
    "NumPy Linear Layer",
    "y = Wx+b",
    `
import numpy as np

def predict(x):
    w = np.array([[2.0]])
    b = np.array([1.0])
    result = np.array([[x]]) @ w + b
    return float(result.item())
`,
    [
        ["print(predict(3))", "7.0"],
        ["print(predict(0))", "1.0"],
        ["print(predict(-2))", "-3.0"]
    ]
);

// 21. LOSS FUNCTION

register(
    "aiml-27-5",
    "NumPy Mean Squared Error",
    "MSE = mean((prediction-target)^2)",
    `
import numpy as np

def loss(a,b):
    a = np.array(a,dtype=float)
    b = np.array(b,dtype=float)
    return float(np.mean((a-b)**2))
`,
    [
        ["print(loss([1,2],[1,2]))", "0.0"],
        ["print(loss([1,2],[2,3]))", "1.0"],
        ["print(loss([0,0],[2,2]))", "4.0"]
    ]
);

// 22. TRAINING LOOP

register(
    "aiml-27-6",
    "Python Gradient Descent Training Loop",
    "w = w - learning_rate * gradient",
    `
def train(start,epochs,lr):
    w = float(start)

    for _ in range(epochs):
        gradient = 2*w
        w -= lr*gradient

    return round(w,4)
`,
    [
        ["print(train(8,3,0.25))", "1.0"],
        ["print(train(10,1,0.5))", "0.0"],
        ["print(train(4,2,0.25))", "1.0"]
    ]
);

// 23. CUSTOMER SEGMENTATION

register(
    "aiml-30-5",
    "NumPy Customer Segmentation",
    "Assign observations to nearest cluster",
    kmeansProgram,
    [
        ["print(centers([10,20,100,110],2))", "[15.0, 105.0]"],
        ["print(centers([1,2,3],1))", "[2.0]"],
        ["print(centers([5,15],2))", "[5.0, 15.0]"]
    ]
);

// ==========================================
// MERGE ORIGINAL AND COMPATIBLE EXAMPLES
// ==========================================

export const compatibleAIMLLessons = aimlLessons.map(
    lesson => ({
        ...lesson,
        examples: [
            ...lesson.examples.map(example => ({
                ...example,
                environmentDependent:
                    /(?:from|import)\s+(?:sklearn|torch)\b/
                    .test(example.code)
            })),
            ...(alternatives[lesson.id] || [])
        ]
    })
);

export const compatibilityExamples =
    compatibleAIMLLessons.flatMap(
        lesson => alternatives[lesson.id] || []
    );

export const compatibilityStatistics = {
    lessons: compatibleAIMLLessons.length,

    originalExamples: aimlLessons.reduce(
        (total,lesson) => total+lesson.examples.length,
        0
    ),

    additionalExamples: compatibilityExamples.length,

    totalExamples: compatibleAIMLLessons.reduce(
        (total,lesson) => total+lesson.examples.length,
        0
    ),

    coveredLessons: Object.keys(alternatives).length
};
