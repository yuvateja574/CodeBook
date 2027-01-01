// CodeBook Project Lab — complete tutorial data (three projects).
export default {
    "git-01": {
        "introduction": "Create a local version-controlled portfolio and inspect the commit history.",
        "requirements": [
            "Git installed",
            "PowerShell",
            "A separate empty practice folder"
        ],
        "explanation": [
            "Create a new dedicated repository, not the real CodeBook repository.",
            "Set a fictional Git identity locally in that repository.",
            "Create a minimal HTML portfolio and commit it.",
            "Add a skills section and create a second commit.",
            "Inspect the commit history and status."
        ],
        "files": [
            {
                "name": "portfolio_git.ps1",
                "code": "$ErrorActionPreference = \"Stop\"\nfunction Invoke-DemoGit {\n    & git @args\n    if ($LASTEXITCODE -ne 0) {\n        throw \"Git command failed: $($args -join ' ')\"\n    }\n}\n\n$folder = Join-Path (Get-Location) \"codebook-demo-portfolio\"\nif (Test-Path $folder) { throw \"Demo folder already exists. Choose a new empty parent folder.\" }\nNew-Item -ItemType Directory -Path $folder | Out-Null\nPush-Location $folder\ntry {\n    Invoke-DemoGit init -b main\n    Invoke-DemoGit config --local user.name \"Demo Student\"\n    Invoke-DemoGit config --local user.email \"demo@example.invalid\"\n\n    @'\n<!doctype html>\n<html lang=\"en\"><head><meta charset=\"utf-8\"><title>Portfolio</title></head>\n<body><h1>Demo Portfolio</h1><p>Learning programming.</p></body></html>\n'@ | Set-Content -Encoding UTF8 index.html\n\n    Invoke-DemoGit add index.html\n    Invoke-DemoGit commit -m \"Create portfolio\"\n\n    $html = Get-Content index.html -Raw\n    $html = $html.Replace(\"</body>\", \"<section><h2>Skills</h2><p>HTML and Python</p></section></body>\")\n    Set-Content -Encoding UTF8 index.html -Value $html\n\n    Invoke-DemoGit add index.html\n    Invoke-DemoGit commit -m \"Add skills section\"\n\n    Invoke-DemoGit log --oneline\n    Invoke-DemoGit status --short\n\n} finally {\n    Pop-Location\n}\n"
            }
        ],
        "commands": [
            "Open a new empty practice folder in PowerShell (not your CodeBook repository).",
            "Copy the displayed PowerShell code into the terminal as one block, or save it as a .ps1 file and run it if your normal policy permits scripts."
        ],
        "output": "Two commits appear in git log --oneline: Add skills section and Create portfolio. Commit hashes differ. git status --short has no output when the worktree is clean.",
        "challenges": [
            "Add a third commit.",
            "Inspect a commit with git show.",
            "View changes with git diff."
        ]
    },
    "git-02": {
        "introduction": "Practice feature branches and resolve an intentional merge conflict in a separate local repository.",
        "requirements": [
            "Git",
            "PowerShell",
            "Branch and merge concepts"
        ],
        "explanation": [
            "Create a dedicated practice repository and commit a base file.",
            "Create two branches from the same base and change the same line independently.",
            "Merge the first branch into main.",
            "Merge the second branch and confirm the expected conflict.",
            "Replace the conflicting demonstration file with a combined version, then commit the resolution."
        ],
        "files": [
            {
                "name": "feature_branches.ps1",
                "code": "$ErrorActionPreference = \"Stop\"\nfunction Invoke-DemoGit {\n    & git @args\n    if ($LASTEXITCODE -ne 0) {\n        throw \"Git command failed: $($args -join ' ')\"\n    }\n}\n\n$folder = Join-Path (Get-Location) \"codebook-demo-branches\"\nif (Test-Path $folder) { throw \"Demo folder already exists. Choose a new empty parent folder.\" }\nNew-Item -ItemType Directory -Path $folder | Out-Null\nPush-Location $folder\ntry {\n    Invoke-DemoGit init -b main\n    Invoke-DemoGit config --local user.name \"Demo Student\"\n    Invoke-DemoGit config --local user.email \"demo@example.invalid\"\n\n    \"Study plan\" | Set-Content -Encoding UTF8 plan.txt\n    Invoke-DemoGit add plan.txt\n    Invoke-DemoGit commit -m \"Initial study plan\"\n\n    Invoke-DemoGit switch -c feature-python\n    \"Study plan: Python\" | Set-Content -Encoding UTF8 plan.txt\n    Invoke-DemoGit add plan.txt\n    Invoke-DemoGit commit -m \"Add Python plan\"\n\n    Invoke-DemoGit switch main\n    Invoke-DemoGit switch -c feature-sql\n    \"Study plan: SQL\" | Set-Content -Encoding UTF8 plan.txt\n    Invoke-DemoGit add plan.txt\n    Invoke-DemoGit commit -m \"Add SQL plan\"\n\n    Invoke-DemoGit switch main\n    Invoke-DemoGit merge feature-python\n\n    & git merge feature-sql\n    if ($LASTEXITCODE -eq 0) { throw \"Expected a conflict, but merge succeeded.\" }\n    $conflicts = @(& git diff --name-only --diff-filter=U)\n    if ($LASTEXITCODE -ne 0 -or $conflicts.Count -ne 1 -or $conflicts[0] -ne \"plan.txt\") {\n        throw \"Unexpected merge state. Inspect the demo repository.\"\n    }\n\n    Write-Host \"Intentional conflict:\"\n    Get-Content plan.txt\n\n    \"Study plan: Python and SQL\" | Set-Content -Encoding UTF8 plan.txt\n    Invoke-DemoGit add plan.txt\n    Invoke-DemoGit commit -m \"Resolve plan conflict\"\n    Invoke-DemoGit log --graph --oneline --all\n    Get-Content plan.txt\n\n} finally {\n    Pop-Location\n}\n"
            }
        ],
        "commands": [
            "Open a new empty practice folder in PowerShell (not your CodeBook repository).",
            "Copy the displayed PowerShell code into the terminal as one block, or save it as a .ps1 file and run it if your normal policy permits scripts."
        ],
        "output": "An intentional merge conflict in plan.txt is detected. After resolving it, the final file contains Study plan: Python and SQL. The commit graph shows both feature branches and a merge commit.",
        "challenges": [
            "Inspect conflict markers before resolving.",
            "Practice a nonconflicting merge in another repository.",
            "Compare git merge and git log --graph."
        ]
    },
    "git-03": {
        "introduction": "Simulate a team release workflow using local feature branches, a rebase, merge and release tags.",
        "requirements": [
            "Git",
            "PowerShell",
            "Branches, rebase and tags"
        ],
        "explanation": [
            "Create a dedicated local practice repository.",
            "Create a feature branch and commit a new file.",
            "Advance main by adding documentation.",
            "Rebase the feature branch onto main; the files are independent so no conflict is expected.",
            "Fast-forward merge the feature and create an annotated release tag."
        ],
        "files": [
            {
                "name": "team_workflow.ps1",
                "code": "$ErrorActionPreference = \"Stop\"\nfunction Invoke-DemoGit {\n    & git @args\n    if ($LASTEXITCODE -ne 0) {\n        throw \"Git command failed: $($args -join ' ')\"\n    }\n}\n\n$folder = Join-Path (Get-Location) \"codebook-demo-release\"\nif (Test-Path $folder) { throw \"Demo folder already exists. Choose a new empty parent folder.\" }\nNew-Item -ItemType Directory -Path $folder | Out-Null\nPush-Location $folder\ntry {\n    Invoke-DemoGit init -b main\n    Invoke-DemoGit config --local user.name \"Demo Student\"\n    Invoke-DemoGit config --local user.email \"demo@example.invalid\"\n\n    \"Local development simulation\" | Set-Content -Encoding UTF8 README.md\n    Invoke-DemoGit add README.md\n    Invoke-DemoGit commit -m \"Initialize project\"\n\n    Invoke-DemoGit switch -c feature-quiz\n    \"Quiz feature example\" | Set-Content -Encoding UTF8 quiz.txt\n    Invoke-DemoGit add quiz.txt\n    Invoke-DemoGit commit -m \"Add quiz feature\"\n\n    Invoke-DemoGit switch main\n    \"Project usage instructions\" | Set-Content -Encoding UTF8 usage.txt\n    Invoke-DemoGit add usage.txt\n    Invoke-DemoGit commit -m \"Add usage documentation\"\n\n    Invoke-DemoGit switch feature-quiz\n    Invoke-DemoGit rebase main\n\n    Invoke-DemoGit switch main\n    Invoke-DemoGit merge --ff-only feature-quiz\n    Invoke-DemoGit tag -a v1.0.0 -m \"Demo release 1.0.0\"\n\n    Invoke-DemoGit log --graph --oneline --decorate --all\n    Invoke-DemoGit tag\n    Invoke-DemoGit status --short\n\n} finally {\n    Pop-Location\n}\n"
            }
        ],
        "commands": [
            "Open a new empty practice folder in PowerShell (not your CodeBook repository).",
            "Copy the displayed PowerShell code into the terminal as one block, or save it as a .ps1 file and run it if your normal policy permits scripts."
        ],
        "output": "History ends with Add quiz feature on main, followed by Add usage documentation and Initialize project. The tag list displays v1.0.0. No remote repository is contacted.",
        "challenges": [
            "Create a second release branch.",
            "Practice reviewing changes with git diff.",
            "Tag a second local release."
        ]
    }
};
