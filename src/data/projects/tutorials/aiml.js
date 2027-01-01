// CodeBook Project Lab — complete tutorial data (three projects).
export default {
    "aiml-01": {
        "introduction": "Train a local K-nearest-neighbors classifier on scikit-learn's included Iris dataset.",
        "requirements": [
            "Python 3.13",
            "numpy",
            "scikit-learn",
            "Classification basics"
        ],
        "explanation": [
            "Load the included Iris dataset without an external API.",
            "Split features and labels into training and test sets.",
            "Use a pipeline that scales features using training data and trains KNN.",
            "Predict held-out labels and print accuracy and a confusion matrix."
        ],
        "files": [
            {
                "name": "flower_classifier.py",
                "code": "from sklearn.datasets import load_iris\nfrom sklearn.model_selection import train_test_split\nfrom sklearn.preprocessing import StandardScaler\nfrom sklearn.neighbors import KNeighborsClassifier\nfrom sklearn.pipeline import make_pipeline\nfrom sklearn.metrics import accuracy_score, confusion_matrix\n\niris = load_iris()\nx_train, x_test, y_train, y_test = train_test_split(\n    iris.data, iris.target, test_size=0.25, random_state=42,\n    stratify=iris.target\n)\nmodel = make_pipeline(StandardScaler(), KNeighborsClassifier(n_neighbors=5))\nmodel.fit(x_train, y_train)\npredictions = model.predict(x_test)\nprint(\"Test examples:\", len(y_test))\nprint(\"Accuracy:\", round(accuracy_score(y_test, predictions), 3))\nprint(\"Confusion matrix:\")\nprint(confusion_matrix(y_test, predictions))\nprint(\"Example prediction:\", iris.target_names[predictions[0]])\n"
            }
        ],
        "commands": [
            "py -3.13 -m pip install numpy scikit-learn",
            "py -3.13 flower_classifier.py"
        ],
        "output": "Test examples: 38\nAccuracy: a value between 0 and 1\nConfusion matrix: 3 × 3 table of correct and incorrect predictions.\nExample prediction: one of setosa, versicolor, virginica.\nActual metrics may vary with library versions.",
        "challenges": [
            "Try different values of k.",
            "Compare scaled and unscaled KNN.",
            "Use cross-validation."
        ]
    },
    "aiml-02": {
        "introduction": "Classify fictional learning messages as lesson-related or social using TF-IDF and Naive Bayes.",
        "requirements": [
            "Python 3.13",
            "scikit-learn",
            "Text feature extraction"
        ],
        "explanation": [
            "Create a small original synthetic text dataset.",
            "Separate training and test messages.",
            "Fit TF-IDF only on training text through a pipeline.",
            "Train a multinomial Naive Bayes classifier.",
            "Evaluate predictions; treat the tiny dataset as a demonstration, not a reliable production classifier."
        ],
        "files": [
            {
                "name": "message_classifier.py",
                "code": "from sklearn.feature_extraction.text import TfidfVectorizer\nfrom sklearn.naive_bayes import MultinomialNB\nfrom sklearn.pipeline import make_pipeline\nfrom sklearn.metrics import accuracy_score\n\ntrain_text = [\n    \"review the python lesson\", \"practice loops and arrays\",\n    \"complete the database exercise\", \"study for the programming quiz\",\n    \"read the class notes\", \"debug the sample function\",\n    \"meet at the garden\", \"happy birthday to you\",\n    \"have a great weekend\", \"let us play chess\",\n    \"see you after lunch\", \"enjoy the school celebration\"\n]\ntrain_labels = [\"lesson\"] * 6 + [\"social\"] * 6\ntest_text = [\n    \"review the programming notes\",\n    \"practice a python exercise\",\n    \"have a happy weekend\",\n    \"meet after lunch\"\n]\ntest_labels = [\"lesson\", \"lesson\", \"social\", \"social\"]\nmodel = make_pipeline(TfidfVectorizer(), MultinomialNB())\nmodel.fit(train_text, train_labels)\npredictions = model.predict(test_text)\nfor text, label in zip(test_text, predictions):\n    print(f\"{label}: {text}\")\nprint(\"Test accuracy:\", accuracy_score(test_labels, predictions))\n"
            }
        ],
        "commands": [
            "py -3.13 -m pip install scikit-learn",
            "py -3.13 message_classifier.py"
        ],
        "output": "Each of four example messages receives a lesson or social label. The final line prints test accuracy. Because the dataset is tiny and synthetic, the result is only a learning demonstration.",
        "challenges": [
            "Add more synthetic examples.",
            "Compare count features and TF-IDF.",
            "Test unfamiliar vocabulary."
        ]
    },
    "aiml-03": {
        "introduction": "Train a small PyTorch neural network locally to classify 8×8 handwritten digit images.",
        "requirements": [
            "Python compatible with installed PyTorch (check wheel availability)",
            "torch",
            "scikit-learn",
            "Neural network basics"
        ],
        "explanation": [
            "Load the included digits dataset and scale pixel values to 0–1.",
            "Split into training and test data before training.",
            "Create a small feed-forward network with 64 inputs and 10 outputs.",
            "Train using cross-entropy and Adam on the CPU.",
            "Evaluate on held-out images and report accuracy."
        ],
        "files": [
            {
                "name": "digit_recognition.py",
                "code": "import torch\nfrom torch import nn\nfrom torch.utils.data import DataLoader, TensorDataset\nfrom sklearn.datasets import load_digits\nfrom sklearn.model_selection import train_test_split\n\ntorch.manual_seed(42)\ndigits = load_digits()\nx_train, x_test, y_train, y_test = train_test_split(\n    digits.data / 16.0, digits.target, test_size=0.2,\n    random_state=42, stratify=digits.target\n)\nx_train = torch.tensor(x_train, dtype=torch.float32)\nx_test = torch.tensor(x_test, dtype=torch.float32)\ny_train = torch.tensor(y_train, dtype=torch.long)\ny_test = torch.tensor(y_test, dtype=torch.long)\n\nloader = DataLoader(TensorDataset(x_train, y_train), batch_size=64, shuffle=True)\nmodel = nn.Sequential(nn.Linear(64, 64), nn.ReLU(), nn.Linear(64, 10))\noptimizer = torch.optim.Adam(model.parameters(), lr=0.01)\nloss_fn = nn.CrossEntropyLoss()\n\nfor epoch in range(10):\n    model.train()\n    total = 0.0\n    for x, y in loader:\n        optimizer.zero_grad()\n        loss = loss_fn(model(x), y)\n        loss.backward()\n        optimizer.step()\n        total += loss.item() * len(x)\n    print(f\"Epoch {epoch + 1}: loss={total / len(x_train):.4f}\")\n\nmodel.eval()\nwith torch.no_grad():\n    predicted = model(x_test).argmax(dim=1)\n    accuracy = (predicted == y_test).float().mean().item()\n    print(\"Test examples:\", len(y_test))\n    print(f\"Test accuracy: {accuracy:.3f}\")\n    print(\"First prediction:\", predicted[0].item())\n"
            }
        ],
        "commands": [
            "py -3.13 -m pip install torch scikit-learn",
            "py -3.13 digit_recognition.py"
        ],
        "output": "Ten epoch loss lines, followed by Test examples: 360 and a measured Test accuracy between 0 and 1. The exact values depend on the training run and installed libraries; loss is often lower after training.",
        "challenges": [
            "Compare two hidden-layer sizes.",
            "Add a confusion matrix.",
            "Compare learning rates using a separate validation set."
        ]
    }
};
