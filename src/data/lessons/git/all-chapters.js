
/* ==========================================
   CODEBOOK - GIT & GITHUB
   30 Chapters | 180 Lessons | 540 Examples
========================================== */

function chapter(number, category, level, content) {
    return content.trim().split("\n")
        .filter(line => line.trim())
        .map((line, index) => {
            const [
                title, explanation,
                command1, output1,
                command2, output2,
                command3, output3
            ] = line.trim().split("|");

            const examples = [
                [command1, output1],
                [command2, output2],
                [command3, output3]
            ].map(([command, output], i) => ({
                operator: `Example ${i + 1}`,
                title: `${title} - Example ${i + 1}`,
                explanation,
                syntax: command,
                code: command,
                output,
                working:
                    `1. Open the appropriate practice repository or GitHub interface.\n` +
                    `2. Check the required files, branches and permissions.\n` +
                    `3. Execute or inspect: ${command}\n` +
                    `4. Compare the result with the expected output.`,
                mistake:
                    "Check the current repository, branch, file names, permissions and command options before proceeding.",
                practice:
                    `Repeat this ${title} example using your own demonstration repository.`
            }));

            return {
                id: `git-${number}-${index + 1}`,
                category:
                    `${String(number).padStart(2, "0")}. ${category}`,
                title,
                level,
                explanation,
                points: [
                    explanation,
                    `Basic command: ${command1}`,
                    `Alternative command: ${command2}`,
                    `Additional example: ${command3}`,
                    "Use a separate practice repository.",
                    "Actual terminal output depends on repository state."
                ],
                syntax: command1,
                code: command1,
                output: output1,
                practice: examples[0].practice,
                examples,
                interview:
                    `Explain ${title}, its purpose, working process and a practical use case.`
            };
        });
}

/* ==========================================
   CHAPTER 01 - INTRODUCTION TO GIT
========================================== */

const ch01 = chapter(
1, "Introduction to Git", "Beginner", `
What is Git|Git is a distributed version control system that tracks changes to files.|git --version|git version 2.x.x|git --help|Git command help|git help git|Git documentation
Version Control|Version control records changes and allows developers to inspect previous versions.|git status|Working tree status|git log --oneline|Commit history|git diff|Unstaged changes
Distributed Git|Every normal clone contains local repository history and can support offline commits.|git rev-parse --git-dir|.git|git log -1|Latest local commit|git branch|Local branches
Git Objects|Git stores commits trees blobs and annotated tags as objects.|git cat-file -t HEAD|commit|git cat-file -p HEAD|Commit contents|git ls-tree HEAD|Tracked tree entries
Git Workflow|Changes move from the working directory to the staging area and then to a commit.|git diff|Working directory changes|git diff --cached|Staged changes|git log -1 --oneline|Latest commit
Git Terminology|HEAD identifies the current checkout while branches and tags reference repository objects.|git symbolic-ref --short HEAD|main|git show-ref|Repository references|git rev-parse HEAD|Current commit hash
`);

/* ==========================================
   CHAPTER 02 - INSTALLATION AND CONFIGURATION
========================================== */

const ch02 = chapter(
2, "Installation and Configuration", "Beginner", `
Verify Git Installation|Verify Git is installed and accessible through PowerShell.|git --version|Installed Git version|Get-Command git|Git executable information|where.exe git|Git executable path
User Configuration|Local Git identity determines the author information for new commits in this repository.|git config --local user.name "Student"|No output on success|git config --local user.email "student@example.invalid"|No output on success|git config --local user.name|Student
Configuration Scope|Git configuration can come from system global and local settings.|git config --local --list|Repository configuration|git config --global --list|Global configuration if available|git config --list --show-origin|Configuration values and origins
Default Branch|Git can initialize repositories with a specified initial branch name.|git init -b main demo-main|Initialized empty Git repository|git init -b develop demo-develop|Initialized empty Git repository|git config --get init.defaultBranch|Configured default if present
Git Editor|Git uses a configured editor when interactive text editing is required.|git config --local core.editor "code --wait"|No output on success|git config --local core.editor|code --wait|git var GIT_EDITOR|code --wait
Git Aliases|Aliases provide shorter names for frequently used Git commands.|git config --local alias.st status|No output on success|git config --local alias.lg "log --oneline"|No output on success|git st|Working tree status
`);

/* ==========================================
   CHAPTER 03 - REPOSITORIES
========================================== */

const ch03 = chapter(
3, "Creating Git Repositories", "Beginner", `
Initialize Repository|Git init creates repository metadata without requiring a remote server.|git init demo1|Initialized empty Git repository|git init -b main demo2|Initialized empty Git repository|git init --bare demo-remote.git|Initialized empty bare repository
Repository Location|Git rev-parse identifies important repository paths.|git rev-parse --show-toplevel|Repository root path|git rev-parse --git-dir|.git|git rev-parse --is-inside-work-tree|true
Repository Metadata|The Git metadata directory contains configuration references and objects.|Get-ChildItem -Force .git|Git metadata entries|Get-Content .git/HEAD|ref: refs/heads/main|git config --local --list|Repository settings
Repository Files|Git can list files in the index and committed tree.|git ls-files|Tracked files|git ls-tree -r HEAD|Committed file entries|git ls-files --others --exclude-standard|Untracked nonignored files
Bare Repositories|Bare repositories contain Git metadata without a normal working tree.|git init --bare lab-bare.git|Initialized empty bare repository|git -C lab-bare.git rev-parse --is-bare-repository|true|git -C lab-bare.git branch -a|Branch list
Repository Health|Git provides commands to inspect object storage and consistency.|git fsck --full|No errors in a healthy repository|git count-objects -v|Object storage statistics|git rev-list --count HEAD|Number of reachable commits
`);

/* ==========================================
   CHAPTER 04 - WORKING DIRECTORY AND STAGING
========================================== */

const ch04 = chapter(
4, "Working Directory and Staging Area", "Beginner", `
Working Directory|The working directory contains the files currently available for editing.|Get-ChildItem|Working directory files|git status --short|Short file status|git diff|Unstaged tracked changes
Stage Files|Git add copies selected file contents into the index.|git add README.md|No output on success|git add notes.txt|No output if file exists|git add src/|Stages files under src
Stage Multiple Files|Git supports staging changes using file lists and path patterns.|git add README.md notes.txt|Stages both existing files|git add --all|Stages additions modifications and deletions|git add -u|Stages tracked changes
Inspect Staging Area|The index can be inspected before creating a commit.|git diff --cached|Staged patch|git diff --cached --stat|Staged change statistics|git ls-files --stage|Index entries
Unstage Files|Git restore with staged removes selected changes from the index without normally changing working files.|git restore --staged README.md|README changes unstaged|git restore --staged notes.txt|Notes changes unstaged|git restore --staged .|Changes under current directory unstaged
Tracked and Untracked Files|Tracked files exist in the index while untracked files have not been added.|git ls-files|Tracked file names|git ls-files --others --exclude-standard|Untracked file names|git status --untracked-files=all|Detailed untracked file status
`);

/* ==========================================
   CHAPTER 05 - COMMITS
========================================== */

const ch05 = chapter(
5, "Git Commits", "Beginner", `
Create Commit|A commit records a snapshot of staged files with metadata and parent references.|git commit -m "Add notes"|New commit if changes are staged|git commit -m "Update README"|New commit if changes are staged|git commit --dry-run|Preview commit contents
Commit Messages|Clear commit messages describe the purpose of a change.|git commit -m "Add login form"|Commit summary|git commit -m "Fix validation"|Commit summary|git commit -m "Update docs" -m "Explain installation steps"|Commit with subject and body
Commit Tracked Changes|The all option stages modified and deleted tracked files before committing.|git commit -am "Update tracked files"|New commit when changes exist|git commit -a --dry-run|Preview tracked changes|git diff HEAD|Changes relative to HEAD
Commit Metadata|Commits contain author committer dates and parent information.|git show --format=fuller --no-patch HEAD|Detailed commit metadata|git log -1 --format=%an|Author name|git log -1 --format=%ae|Author email
Amend Local Commit|Amend replaces the latest commit and should normally be limited to unpublished work.|git commit --amend --no-edit|Replaces latest local commit|git commit --amend -m "Correct message"|Replaces latest commit message|git show --stat HEAD|Inspect amended commit
Empty Commits|An empty commit records a history event without changing tracked file contents.|git commit --allow-empty -m "Start milestone"|New empty commit|git show --stat HEAD|Commit metadata without file changes|git diff HEAD~1 HEAD|Empty diff for an empty commit
`);

/* ==========================================
   CHAPTER 06 - STATUS LOG AND HISTORY
========================================== */

const ch06 = chapter(
6, "Status Log and History", "Beginner", `
Git Status|Status reports the current branch and file changes.|git status|Detailed status|git status -s|Compact status|git status -sb|Branch and compact status
Git Log|Log displays reachable commit history.|git log|Full commit history|git log --oneline|Compact commit history|git log -5|Up to five commits
Graph History|Graph formatting displays relationships between commits and branches.|git log --graph --oneline|Commit graph|git log --graph --all --oneline|Graph across references|git log --oneline --decorate|History with reference names
Filter History|Git history can be filtered by author date and message.|git log --author="Student"|Matching author commits|git log --since="7 days ago"|Recent commits|git log --grep="Fix"|Matching commit messages
Inspect Commit|Git show displays commit information and its patch.|git show HEAD|Latest commit and patch|git show --stat HEAD|Commit change statistics|git show --name-only HEAD|Changed file names
File History|Git can display changes and history associated with a file.|git log -- README.md|README commit history|git log -p -- README.md|README history with patches|git log --follow -- README.md|History following file renames
`);

/* ==========================================
   CHAPTER 07 - GIT DIFF
========================================== */

const ch07 = chapter(
7, "Git Diff", "Beginner", `
Unstaged Diff|Default git diff compares tracked working files against the index.|git diff|Unstaged patch|git diff -- README.md|Unstaged README changes|git diff --stat|Unstaged change statistics
Staged Diff|Cached diff compares the index against HEAD.|git diff --cached|Staged patch|git diff --staged -- README.md|Staged README patch|git diff --cached --name-only|Staged file names
Compare Commits|Git diff can compare two commit snapshots.|git diff HEAD~1 HEAD|Changes between commits|git diff HEAD~2 HEAD|Changes across two commits|git diff HEAD~1 HEAD --stat|Commit comparison statistics
Compare Branches|Branch comparisons show differences between referenced snapshots.|git diff main feature|Snapshot differences|git diff main...feature|Feature changes since merge base|git diff main feature --name-only|Different file names
Diff Formatting|Diff options control context and presentation.|git diff --word-diff|Word-level differences|git diff -U1|Patch with one context line|git diff --color=never|Patch without terminal colors
Diff Inspection|Diff can report whitespace issues and changed file counts.|git diff --check|Whitespace errors if present|git diff --numstat|Numeric change statistics|git diff --name-status|Changed file names and status
`);

/* ==========================================
   CHAPTER 08 - GIT IGNORE
========================================== */

const ch08 = chapter(
8, "Git Ignore", "Beginner", `
Ignore Files|A gitignore file defines patterns for untracked files that Git should normally ignore.|Add-Content .gitignore "*.log"|Adds log ignore pattern|Add-Content .gitignore ".env"|Adds environment file pattern|git status --ignored|Status including ignored files
Ignore Directories|Directory patterns can exclude generated dependencies and build artifacts.|Add-Content .gitignore "node_modules/"|Adds dependency ignore pattern|Add-Content .gitignore "dist/"|Adds build ignore pattern|Add-Content .gitignore "__pycache__/"|Adds Python cache pattern
Ignore Patterns|Wildcards and anchored patterns control which paths are ignored.|Add-Content .gitignore "*.tmp"|Ignores temporary files|Add-Content .gitignore "/build/"|Ignores root build directory|Add-Content .gitignore "!important.tmp"|Exception for important.tmp
Check Ignore Rules|Check-ignore identifies matching ignore patterns.|git check-ignore debug.log|debug.log if ignored|git check-ignore -v debug.log|Matching rule and source|git check-ignore .env|.env if ignored
Local Exclusions|Repository-specific exclusions can be stored without committing them.|Add-Content .git/info/exclude "local-notes.txt"|Adds local exclusion|git check-ignore local-notes.txt|local-notes.txt|Get-Content .git/info/exclude|Local exclusion patterns
Inspect Ignored Files|Git can list ignored files and preview removal without deleting them.|git ls-files --others --ignored --exclude-standard|Ignored untracked files|git status --ignored --short|Ignored file status|git clean -ndX|Preview ignored files eligible for removal
`);

/* ==========================================
   CHAPTER 09 - GIT BRANCHES
========================================== */

const ch09 = chapter(
9, "Git Branches", "Beginner", `
Branch Fundamentals|A branch is a movable reference to a commit.|git branch|Local branch list|git branch --show-current|Current branch name|git branch -v|Branches with commit summaries
Create Branches|Creating a branch does not automatically switch to it.|git branch feature|Creates feature branch|git branch testing|Creates testing branch|git branch documentation|Creates documentation branch
Inspect Branches|Branch listing options identify references and their relationships.|git branch -a|Local and remote tracking branches|git branch -r|Remote tracking branches|git branch -vv|Branches with upstream information
Branch Starting Points|A branch can start at an existing commit or reference.|git branch experiment HEAD|Branch at current commit|git branch old-version HEAD~1|Branch at parent commit|git branch main-copy main|Branch at main
Rename Branches|Renaming updates a local branch name.|git branch -m feature feature-ui|Renames feature branch|git branch -m testing quality|Renames testing branch|git branch --list|Updated branch names
Branch Relationships|Git can identify branches that contain or have merged particular commits.|git branch --merged main|Branches merged into main|git branch --no-merged main|Branches not merged into main|git branch --contains HEAD|Branches containing HEAD
`);

/* ==========================================
   CHAPTER 10 - SWITCHING BRANCHES
========================================== */

const ch10 = chapter(
10, "Switching and Managing Branches", "Beginner", `
Switch Branch|Git switch changes the current branch when working changes permit it.|git switch main|Switched to branch main|git switch feature-ui|Switched to branch feature-ui|git switch -|Switched to previous branch
Create and Switch|The create option creates and checks out a new branch.|git switch -c login|Switched to a new branch login|git switch -c dashboard|Switched to a new branch dashboard|git switch -c api main|Creates api from main
Checkout Branch|Checkout is an older command supporting branch switching and file restoration.|git checkout main|Switched to branch main|git checkout -b design|Switched to a new branch design|git checkout -|Switched to previous branch
Detached HEAD|Detached HEAD checks out a commit directly rather than attaching HEAD to a branch.|git switch --detach HEAD~1|HEAD is now at an earlier commit|git branch --show-current|Empty output when detached|git switch main|Returns to main branch
Delete Merged Branch|The lowercase delete option normally refuses to remove unmerged branches.|git branch -d documentation|Deleted merged branch if safe|git branch -d quality|Deleted merged branch if safe|git branch --merged|Remaining merged branches
Track Remote Branch|A local branch can follow a remote tracking branch.|git switch --track origin/feature|Creates tracking branch if available|git branch -vv|Tracking information|git status -sb|Branch and upstream status
`);

/* ==========================================
   CHAPTER 11 - GIT MERGE
========================================== */

const ch11 = chapter(
11, "Git Merge", "Intermediate", `
Merge Fundamentals|Merge combines another branch history into the current branch.|git switch main|Switched to main|git merge feature-ui|Merge result depends on history|git log --graph --oneline --all|Combined history graph
Fast Forward Merge|A fast forward updates a branch reference when no divergent commits exist.|git merge --ff-only login|Fast forward or refusal|git merge --ff-only dashboard|Fast forward or refusal|git log --oneline -3|Recent commits
Merge Commit|A no fast forward merge creates a merge commit when merging new history.|git merge --no-ff feature-ui|Merge commit or conflict|git show --no-patch HEAD|Latest commit details|git log -1 --format=%P|Parent commit hashes
Preview Merge Differences|Inspect branch differences and merge bases before merging.|git merge-base main feature-ui|Common ancestor hash|git diff main...feature-ui --stat|Feature change summary|git log main..feature-ui --oneline|Commits exclusive to feature
Squash Merge|Squash merge stages combined changes without recording the other branch as a merge parent.|git merge --squash feature-ui|Squashed changes staged if successful|git diff --cached --stat|Staged change summary|git commit -m "Add feature"|Single new commit
Merge Control|Merge options support inspection before completion and recovery from conflicts.|git merge --no-ff --no-commit feature-ui|Merge paused before commit if successful|git merge --abort|Aborts an active merge|git merge --continue|Continues a resolved active merge
`);

/* ==========================================
   CHAPTER 12 - MERGE CONFLICTS
========================================== */

const ch12 = chapter(
12, "Merge Conflict Resolution", "Intermediate", `
Identify Conflicts|Conflicts occur when Git cannot automatically reconcile changes.|git status|Unmerged paths if conflicted|git diff --name-only --diff-filter=U|Conflicted file names|git ls-files -u|Unmerged index entries
Inspect Conflicts|Conflict inspection helps understand both versions before editing.|git diff|Conflict differences|git show :2:README.md|Current side of conflicted README|git show :3:README.md|Incoming side of conflicted README
Resolve Conflicts|Manually edit conflict markers and stage the intended result.|code README.md|Opens file for editing|git add README.md|Marks file resolved|git status|Remaining merge status
Choose Conflict Version|During a normal merge ours and theirs identify the current and incoming versions.|git restore --ours README.md|Restores current side|git restore --theirs README.md|Restores incoming side|git diff -- README.md|Inspect selected version
Finish Merge|After resolving all conflicts complete the active merge.|git diff --cached --check|Checks staged whitespace issues|git merge --continue|Completes merge after resolution|git log --graph --oneline -5|Recent merged history
Abort Merge|Abort attempts to restore the premerge state when a merge is in progress.|git status|Active merge status|git merge --abort|Merge aborted if possible|git status -sb|Status after abort
`);

/* ==========================================
   CHAPTER 13 - GIT STASH
========================================== */

const ch13 = chapter(
13, "Git Stash", "Intermediate", `
Create Stash|Stash temporarily stores tracked working changes and index changes.|git stash push|Saved working directory and index state|git stash push -m "Work in progress"|Named stash created|git stash push -u -m "Include untracked"|Stash includes untracked files
List Stashes|Stash entries can be listed and inspected.|git stash list|Available stash entries|git stash show "stash@{0}"|Latest stash summary|git stash show -p "stash@{0}"|Latest stash patch
Apply Stash|Apply restores a stash without automatically removing its entry.|git stash apply|Applies latest stash|git stash apply "stash@{1}"|Applies second stash if present|git stash apply --index "stash@{0}"|Attempts to restore index state too
Pop Stash|Pop applies a stash and removes it when application succeeds.|git stash pop|Applies and removes latest stash on success|git stash pop "stash@{1}"|Applies selected stash|git stash list|Remaining stash entries
Stash Specific Files|Stash can save selected paths instead of every tracked change.|git stash push -m "Docs" -- README.md|Stashes README changes|git stash push --keep-index|Preserves staged changes in working state|git stash show --stat|Stash statistics
Stash Recovery|A stash can be applied on a new branch created from its original base.|git stash branch recovered-work "stash@{0}"|Creates branch and applies stash|git status|Recovered working changes|git stash list|Remaining stash entries
`);

/* ==========================================
   CHAPTER 14 - RESTORE RESET AND REVERT
========================================== */

const ch14 = chapter(
14, "Restore Reset and Revert", "Intermediate", `
Restore Working Files|Restore can replace working file contents and discard unstaged edits so use only disposable files.|git diff -- notes.txt|Inspect edits before restoring|git restore -- notes.txt|Restores tracked notes from index|git status --short|Updated working status
Restore From Commit|Restore can copy a file from an earlier snapshot into the working directory.|git show HEAD~1:README.md|Previous README contents|git restore --source=HEAD~1 -- README.md|Restores earlier README version|git diff -- README.md|Restored file differences
Soft Reset|Soft reset moves the current branch while retaining index and working files in a disposable repository.|git log --oneline -3|Inspect recent commits|git reset --soft HEAD~1|Moves HEAD back and retains staged contents|git diff --cached|Changes retained in staging
Mixed Reset|Mixed reset moves the branch and resets the index while retaining working files.|git reset --mixed HEAD~1|Moves HEAD and unstages changes|git status --short|Working changes after reset|git diff|Unstaged differences
Git Revert|Revert creates a new commit that reverses an earlier commit without deleting history.|git revert HEAD|New reversal commit or conflict|git revert --no-commit HEAD|Stages reversal without committing|git revert --abort|Aborts an active revert sequence
Recovery Inspection|Reflog helps locate previous local reference positions after history changes.|git reflog|Local HEAD movement history|git reflog -5|Five recent reflog entries|git show "HEAD@{1}"|Previous recorded HEAD position
`);

/* ==========================================
   CHAPTER 15 - GIT REBASE
========================================== */

const ch15 = chapter(
15, "Git Rebase", "Intermediate", `
Rebase Fundamentals|Rebase replays commits onto another base and changes their commit identities.|git switch feature-ui|Switched to feature branch|git rebase main|Rebased branch or conflict|git log --graph --oneline --all|Updated history graph
Inspect Rebase|Inspect unpublished commits before rebasing them.|git log main..feature-ui --oneline|Feature-only commits|git merge-base main feature-ui|Common ancestor|git status|Current working status
Interactive Rebase|Interactive rebase allows editing unpublished commit sequences.|git rebase -i HEAD~2|Opens interactive rebase editor|git rebase -i HEAD~3|Opens editor for three commits|git rebase -i main|Opens editor for branch commits
Squash Commits|Interactive rebase can combine selected local commits using squash or fixup instructions.|git rebase -i HEAD~3|Editor with commit instructions|git log --oneline -3|Inspect resulting history|git show --stat HEAD|Inspect combined commit
Rebase Conflicts|Resolve conflicts manually before continuing the active rebase.|git status|Rebase conflict status|git add README.md|Stages resolved file|git rebase --continue|Continues rebase
Abort Rebase|Abort returns an active rebase to its original branch state.|git status|Rebase progress|git rebase --abort|Rebase aborted|git log --oneline -5|Restored branch history
`);

/* ==========================================
   CHAPTER 16 - CHERRY PICK
========================================== */

const ch16 = chapter(
16, "Git Cherry-Pick", "Intermediate", `
Cherry Pick Fundamentals|Cherry-pick applies changes introduced by selected commits to the current branch.|git log feature-ui --oneline|Find source commits|git cherry-pick feature-ui|Applies feature tip commit|git log -1 --oneline|New commit summary
Select Multiple Commits|Cherry-pick accepts multiple commit references when their changes are appropriate.|git cherry-pick feature-ui~1 feature-ui|Applies two selected commits|git cherry-pick feature-ui~2..feature-ui|Applies commits in selected range|git log -3 --oneline|Recent resulting commits
Cherry Pick Without Commit|The no commit option applies selected changes to the index and working tree.|git cherry-pick -n feature-ui|Changes applied without commit|git diff --cached|Inspect staged changes|git commit -m "Apply selected feature"|Creates reviewed commit
Record Commit Origin|The x option records the original commit reference for successful cherry-picks.|git cherry-pick -x feature-ui|New commit with origin reference|git log -1 --format=%B|Commit message with origin|git show --stat HEAD|Applied change summary
Cherry Pick Conflicts|Conflicted cherry-picks require resolving files before continuing.|git status|Conflicted paths|git add README.md|Stages resolved README|git cherry-pick --continue|Continues cherry-pick
Abort Cherry Pick|Abort cancels an active cherry-pick sequence and restores its starting state.|git status|Sequence status|git cherry-pick --abort|Cherry-pick aborted|git log -3 --oneline|Restored history
`);

/* ==========================================
   CHAPTER 17 - TAGS AND RELEASES
========================================== */

const ch17 = chapter(
17, "Git Tags and Releases", "Intermediate", `
Lightweight Tags|Lightweight tags are named references usually used to identify particular commits.|git tag v1.0.0|Creates lightweight tag|git tag v1.1.0 HEAD|Creates tag at HEAD|git tag --list|Available tags
Annotated Tags|Annotated tags contain tagger metadata and a message.|git tag -a v2.0.0 -m "Version 2"|Creates annotated tag|git show v2.0.0|Tag metadata and target|git cat-file -t v2.0.0|tag
Inspect Tags|Git can filter tags and identify tags associated with commits.|git tag -l "v1.*"|Matching version tags|git tag --points-at HEAD|Tags at current commit|git describe --tags --always|Nearest tag description or hash
Tag Historical Commits|Tags can identify earlier commits in repository history.|git tag milestone-1 HEAD~1|Tags parent commit|git tag milestone-2 HEAD~2|Tags grandparent commit|git show milestone-1|Tagged commit details
Version Comparison|Compare tagged versions to understand release changes.|git log v1.0.0..v2.0.0 --oneline|Commits between versions|git diff v1.0.0 v2.0.0 --stat|Release change statistics|git diff v1.0.0 v2.0.0 --name-only|Changed release files
GitHub Releases|GitHub releases associate version tags with release notes and optional assets.|gh release list|Repository release list|gh release view v1.0.0|Release details if published|gh release view v2.0.0 --json name,tagName|Release name and tag
`);

/* ==========================================
   CHAPTER 18 - REMOTE REPOSITORIES
========================================== */

const ch18 = chapter(
18, "Remote Repositories", "Intermediate", `
Remote Fundamentals|A remote is a named reference to another repository location.|git remote|Remote names|git remote -v|Remote fetch and push URLs|git remote show origin|Origin details if configured
Add Remote|A remote can refer to a local bare repository or authorized online repository.|git remote add lab ./lab-bare.git|Adds local lab remote|git remote get-url lab|./lab-bare.git|git remote -v|Updated remote list
Remote URLs|Inspect configured repository addresses before network operations.|git remote get-url origin|Origin URL|git remote get-url --push origin|Origin push URL|git config --get remote.origin.url|Configured origin URL
Rename Remote|Renaming changes the local remote name and associated tracking configuration.|git remote rename lab practice|Renames lab remote|git remote -v|Updated remote names|git remote show -n practice|Cached remote details
Remote References|Remote references can be inspected without modifying remote branches.|git ls-remote origin|Remote references|git ls-remote --heads origin|Remote branch references|git ls-remote --tags origin|Remote tag references
Remove Remote Configuration|Removing a remote deletes its local configuration rather than the hosted repository.|git remote remove practice|Removes local practice configuration|git remote -v|Remaining remotes|git config --local --list|Updated local configuration
`);

/* ==========================================
   CHAPTER 19 - CLONE FETCH PULL PUSH
========================================== */

const ch19 = chapter(
19, "Clone Fetch Pull and Push", "Intermediate", `
Git Clone|Clone creates a local repository from another accessible repository.|git clone ./lab-bare.git clone-lab|Clones local repository|git clone --no-checkout ./lab-bare.git clone-meta|Clones without checking out files|git clone --bare ./lab-bare.git clone-bare.git|Creates bare clone
Git Fetch|Fetch downloads remote objects and updates remote tracking references.|git fetch origin|Fetch result|git fetch --all|Fetches configured remotes|git fetch --tags origin|Fetches remote tags
Inspect Fetched Changes|Inspect remote tracking branches before integrating changes.|git log HEAD..origin/main --oneline|Incoming commits|git diff HEAD origin/main --stat|Incoming change summary|git branch -r|Remote tracking branches
Git Pull|Pull fetches and integrates remote changes into the current branch.|git pull --ff-only origin main|Fast forward or refusal|git pull --ff-only|Updates from configured upstream if possible|git status -sb|Branch synchronization status
Git Push|Push sends local commits to an authorized remote repository.|git push -u lab main|Pushes main and sets upstream if permitted|git push --dry-run lab main|Previews push|git push lab feature-ui|Pushes selected feature branch
Upstream Tracking|Upstream configuration links a local branch to a remote tracking branch.|git branch -vv|Branch upstream details|git branch --set-upstream-to=origin/main main|Sets upstream if reference exists|git rev-list --left-right --count HEAD...origin/main|Ahead and behind counts
`);

/* ==========================================
   CHAPTER 20 - INTRODUCTION TO GITHUB
========================================== */

const ch20 = chapter(
20, "Introduction to GitHub", "Beginner", `
What is GitHub|GitHub hosts Git repositories and provides collaboration tools.|gh --version|GitHub CLI version if installed|gh repo view|Current hosted repository details|gh repo view --web|Opens repository in browser
GitHub Authentication|Use an authorized account and official authentication without exposing credentials.|gh auth status|Authentication status|gh auth login|Interactive official sign-in flow|gh api user --jq .login|Authenticated username
GitHub Repository Details|Repository metadata describes ownership visibility and default branches.|gh repo view --json name|Repository name|gh repo view --json visibility|Repository visibility|gh repo view --json defaultBranchRef|Default branch details
Explore Public Repositories|Public repository metadata can be inspected through GitHub CLI.|gh repo view octocat/Hello-World|Public demo repository information|gh repo view octocat/Hello-World --json description|Repository description|gh repo view octocat/Hello-World --web|Opens public demo repository
GitHub Profiles|Public profiles describe GitHub users and their public projects.|gh api users/octocat --jq .login|octocat|gh api users/octocat --jq .public_repos|Public repository count|gh repo list octocat --limit 5|Up to five visible repositories
GitHub Navigation|GitHub CLI can open common repository collaboration interfaces.|gh repo view --web|Opens repository page|gh issue list --web|Opens issues page|gh pr list --web|Opens pull requests page
`);

/* ==========================================
   CHAPTER 21 - REPOSITORY MANAGEMENT
========================================== */

const ch21 = chapter(
21, "GitHub Repository Management", "Intermediate", `
List Repositories|Repository lists can be filtered by owner and visibility.|gh repo list --limit 10|Up to ten accessible repositories|gh repo list --visibility private|Accessible private repositories|gh repo list --visibility public|Public repositories
Create Practice Repository|Create a private repository only when you have permission and intend to create it.|gh repo create codebook-git-demo --private|Creates private demo repository if available|gh repo view codebook-git-demo|Demo repository details|gh repo list --limit 5|Recent repository list
Repository Metadata|Inspect repository descriptions languages and URLs.|gh repo view --json description|Repository description|gh repo view --json languages|Repository language information|gh repo view --json url|Repository URL
Repository Branches|GitHub exposes hosted branch information through its API.|gh api repos/{owner}/{repo}/branches --jq ".[].name"|Hosted branch names|gh repo view --json defaultBranchRef|Default branch|git branch -r|Locally known remote branches
Repository Settings|Inspect repository capabilities and visibility without changing access.|gh repo view --json isPrivate|Private repository flag|gh repo view --json hasIssuesEnabled|Issues enabled flag|gh repo view --json isArchived|Archived repository flag
Fork Inspection|Forks are separate hosted repositories related to an upstream repository.|gh repo view --json isFork|Fork status|gh repo view --json parent|Parent repository details|gh api repos/{owner}/{repo}/forks --jq ".[].full_name"|Visible fork names
`);

/* ==========================================
   CHAPTER 22 - PULL REQUESTS AND CODE REVIEW
========================================== */

const ch22 = chapter(
22, "Pull Requests and Code Review", "Intermediate", `
Pull Request Fundamentals|A pull request proposes changes for review and possible integration.|gh pr list|Open pull requests|gh pr list --state merged|Merged pull requests|gh pr list --state closed|Closed pull requests
Create Draft Pull Request|Draft pull requests communicate unfinished work before formal review.|gh pr create --draft --title "Demo feature" --body "Practice changes"|Creates draft PR if prerequisites are met|gh pr status|Relevant pull request status|gh pr view --web|Opens current pull request
Inspect Pull Request|Review pull request metadata before taking actions.|gh pr view 1|Pull request 1 details if present|gh pr view 1 --json title,state|Pull request title and state|gh pr view 1 --comments|Pull request discussion
Review Changes|Inspect proposed changes and automated checks.|gh pr diff 1|Pull request patch|gh pr diff 1 --name-only|Changed file names|gh pr checks 1|Check results
Review Feedback|Review comments should explain actionable improvements respectfully.|gh pr view 1 --json reviews|Submitted reviews|gh pr view 1 --json reviewDecision|Current review decision|gh pr view 1 --json comments|Discussion comments
Merge Readiness|Inspect mergeability and required checks before an authorized merge.|gh pr view 1 --json mergeable|Mergeability status|gh pr view 1 --json mergeStateStatus|Merge state|gh pr checks 1 --watch|Waits for checks to finish
`);

/* ==========================================
   CHAPTER 23 - ISSUES AND PROJECTS
========================================== */

const ch23 = chapter(
23, "GitHub Issues and Projects", "Intermediate", `
GitHub Issues|Issues track bugs tasks feature requests and discussions.|gh issue list|Open issues|gh issue list --state closed|Closed issues|gh issue list --state all|Open and closed issues
Create Demo Issue|Issues should contain clear descriptions and reproducible information.|gh issue create --title "Demo task" --body "Practice documentation task"|Creates issue in authorized demo repository|gh issue view 1|Issue details|gh issue status|Relevant issue status
Issue Search|Filters help find issues matching particular criteria.|gh issue list --search "documentation"|Matching issues|gh issue list --label bug|Issues labeled bug|gh issue list --assignee "@me"|Issues assigned to current user
Issue Labels|Labels categorize work by type priority or other project conventions.|gh label list|Repository labels|gh label list --search bug|Matching labels|gh issue view 1 --json labels|Labels on issue 1
GitHub Projects|Projects organize issues and pull requests into planning views.|gh project list --owner "@me"|Accessible personal projects|gh project view 1 --owner "@me"|Project details if present|gh project item-list 1 --owner "@me"|Project items if authorized
Milestones|Milestones group issues and pull requests around delivery goals.|gh api repos/{owner}/{repo}/milestones|Open milestone metadata|gh api "repos/{owner}/{repo}/milestones?state=all"|All milestone metadata|gh issue list --milestone "Version 1"|Issues assigned to named milestone
`);

/* ==========================================
   CHAPTER 24 - MARKDOWN AND README
========================================== */

const ch24 = chapter(
24, "Markdown and README Files", "Beginner", `
Markdown Headings|Hash symbols create different heading levels in Markdown.|# CodeBook|Level one heading|## Installation|Level two heading|### Requirements|Level three heading
Markdown Formatting|Markdown supports emphasis and inline code formatting.|**Important**|Bold text|*Note*|Italic text|~Deprecated~|Strikethrough on GitHub
Markdown Lists|Markdown supports unordered ordered and task lists.|- Python|Unordered list item|1. Install Git|Ordered list item|- [ ] Complete lesson|Unchecked task item
Markdown Links|Markdown links reference websites or repository files.|[Git](https://git-scm.com)|Link labeled Git|[README](README.md)|Relative file link|[License](LICENSE)|Relative license link
Markdown Code|Code fences and backticks identify source code and commands.|\`git status\`|Inline code|\`\`\`python\\nprint(42)\\n\`\`\`|Python code block|\`\`\`powershell\\ngit --version\\n\`\`\`|PowerShell code block
README Documentation|A README explains project purpose installation and usage.|# Student Management|Project title|## Getting Started|Setup section|## Features|Feature documentation section
`);

/* ==========================================
   CHAPTER 25 - GITHUB PAGES
========================================== */

const ch25 = chapter(
25, "GitHub Pages", "Intermediate", `
Static Website Fundamentals|GitHub Pages hosts static website files from supported publishing sources.|Get-ChildItem *.html|HTML files in current directory|Get-Content index.html|Website source if present|git status --short|Website file changes
Prepare Website|A static website requires an entry page and valid resource paths.|git ls-files index.html|Tracked entry page|git ls-files "*.css"|Tracked stylesheets|git ls-files "*.js"|Tracked JavaScript files
Inspect Pages Configuration|Repository Pages settings identify the current publishing configuration.|gh api repos/{owner}/{repo}/pages|Pages settings if enabled|gh api repos/{owner}/{repo}/pages --jq .html_url|Published website URL|gh api repos/{owner}/{repo}/pages --jq .build_type|Publishing build type
Publishing Sources|Pages can publish from a configured branch folder or Actions workflow.|git branch -a|Available branches|git ls-tree HEAD docs|Documentation folder if tracked|git ls-tree HEAD .github/workflows|Workflow folder if tracked
Pages Build Status|Inspect available Pages build information for branch-based publishing.|gh api repos/{owner}/{repo}/pages/builds/latest|Latest build if available|gh api repos/{owner}/{repo}/pages/builds|Build history if available|gh run list --limit 5|Recent Actions runs
Website Verification|Check published URLs and inspect the returned website response.|gh api repos/{owner}/{repo}/pages --jq .html_url|Configured site URL|Invoke-WebRequest -Uri "https://example.com"|Example HTTP response|git log -1 --oneline|Latest local website commit
`);

/* ==========================================
   CHAPTER 26 - GITHUB ACTIONS AND CI/CD
========================================== */

const ch26 = chapter(
26, "GitHub Actions and CI/CD", "Advanced", `
CI CD Fundamentals|Continuous integration validates changes while continuous delivery prepares reviewed releases.|gh workflow list|Available workflows|gh run list|Workflow run history|gh run list --status failure|Failed runs
Workflow Files|GitHub Actions workflows are YAML files under the workflows directory.|Get-ChildItem .github/workflows|Workflow files if present|Get-Content .github/workflows/ci.yml|CI configuration if present|git ls-files .github/workflows|Tracked workflow files
Workflow Triggers|Events such as push and pull request can trigger configured workflows.|gh workflow view ci.yml|CI workflow information|gh workflow view ci.yml --yaml|Workflow YAML|gh run list --event push|Runs triggered by push
Workflow Jobs|Jobs contain steps that execute in configured runner environments.|gh run view|Selects a recent run interactively|gh run list --limit 1|Latest workflow run|gh workflow view ci.yml --yaml|Job and step definitions
Workflow Logs|Logs help identify failed commands and test results.|gh run view --log|Selected run logs|gh run view --log-failed|Failed step logs|gh run list --status completed|Completed runs
Workflow Monitoring|Run status can be monitored without changing repository configuration.|gh run list --status in_progress|Active runs|gh run list --status queued|Queued runs|gh run watch|Watches a selected active run
`);

/* ==========================================
   CHAPTER 27 - SECURITY AND AUTHENTICATION
========================================== */

const ch27 = chapter(
27, "GitHub Security and Authentication", "Advanced", `
Secure Authentication|Use approved authentication and avoid exposing passwords or tokens in source code.|gh auth status|Current authentication status|gh api user --jq .login|Authenticated username|git config --get credential.helper|Configured credential helper
SSH Configuration Inspection|SSH authentication uses a public and private key pair with the private key kept confidential.|ssh -V|SSH client version|Get-ChildItem ~/.ssh -Filter *.pub|Public key files only|ssh -T git@github.com|Authentication result after host verification
Protect Environment Files|Ignore local environment files and inspect whether they are already tracked.|git check-ignore -v .env|Matching ignore rule if present|git ls-files -- .env|Tracked environment file name if present|git status --ignored --short|Ignored file status
Repository Visibility|Review repository visibility before publishing any project files.|gh repo view --json visibility|Repository visibility|gh repo view --json isPrivate|Private repository flag|gh repo view --json owner|Repository owner information
Branch Protection|Protected branches can require reviews and successful checks before integration.|gh api repos/{owner}/{repo}/branches/main --jq .protected|Branch protection flag|gh api repos/{owner}/{repo}/branches/main/protection|Protection details if authorized|gh pr checks 1|Pull request check status
Dependency Security|Review dependency information and security alerts through authorized interfaces.|gh repo view --web|Opens repository security interface through browser navigation|gh api repos/{owner}/{repo}/dependabot/alerts --jq ".[].state"|Alert states if authorized|git ls-files package-lock.json|Tracked dependency lockfile
`);

/* ==========================================
   CHAPTER 28 - ADVANCED GIT COMMANDS
========================================== */

const ch28 = chapter(
28, "Advanced Git Commands", "Advanced", `
Git Reflog|Reflog records local reference movements for troubleshooting and recovery.|git reflog|Reference movement history|git reflog show main|Main branch reflog|git show "HEAD@{2}"|Earlier recorded HEAD commit
Git Blame|Blame identifies the commit associated with each line of a tracked file.|git blame README.md|Line attribution|git blame -L 1,3 README.md|Attribution for selected lines|git blame -w README.md|Attribution ignoring whitespace changes
Git Bisect|Bisect uses binary search through commit history to locate a regression.|git bisect start|Starts bisect session|git bisect log|Current bisect session log|git bisect reset|Ends bisect and restores original checkout
Git Worktree|Worktree allows multiple working directories associated with one repository.|git worktree list|Registered working trees|git worktree add -b lab-work ../GitLab-Worktree main|Creates separate practice worktree|git worktree list --porcelain|Machine readable worktree information
Git Submodules|Submodules reference particular commits in separate repositories.|git submodule status|Submodule commit information|git submodule foreach git status --short|Status inside initialized submodules|git config -f .gitmodules --list|Submodule configuration if present
Git Archive|Archive exports tracked snapshot contents without normal repository metadata.|git archive --format=zip --output=demo.zip HEAD|Creates ZIP snapshot|git archive --format=tar --output=demo.tar HEAD|Creates TAR snapshot|git archive --list|Supported archive formats
`);

/* ==========================================
   CHAPTER 29 - PROFESSIONAL GIT WORKFLOWS
========================================== */

const ch29 = chapter(
29, "Professional Git Workflows", "Advanced", `
Feature Branch Workflow|Develop isolated features on separate branches before review and integration.|git switch -c feature/profile main|Creates profile feature branch|git status -sb|Feature branch status|git diff main...HEAD --stat|Feature change summary
Bug Fix Workflow|Keep bug fixes focused and verify the affected changes.|git switch -c fix/validation main|Creates fix branch|git diff --check|Checks patch whitespace|git commit -m "Fix input validation"|Commits staged fix
Release Workflow|Release preparation uses reviewed commits and version identifiers.|git switch -c release/v3 main|Creates release branch|git tag -a v3.0.0 -m "Version 3"|Tags reviewed release commit|git show v3.0.0|Release tag information
Documentation Workflow|Documentation updates can be reviewed independently of unrelated source changes.|git switch -c docs/setup main|Creates documentation branch|git add README.md|Stages README|git diff --cached -- README.md|Reviews staged documentation
Team Synchronization|Fetch and inspect upstream changes before updating local work.|git fetch origin|Downloads remote updates|git log HEAD..origin/main --oneline|Incoming main commits|git status -sb|Current branch synchronization
Precommit Review|Review staged content before recording a commit.|git diff --cached --check|Whitespace check|git diff --cached --stat|Staged change summary|git commit --dry-run|Commit preview
`);

/* ==========================================
   CHAPTER 30 - PROJECTS AND INTERVIEW
========================================== */

const ch30 = chapter(
30, "Projects and Interview Questions", "Advanced", `
Project Repository Setup|Create an isolated repository for a sample student project.|git init -b main student-demo|Creates student demo repository|git -C student-demo status|New repository status|git -C student-demo branch --show-current|main
Project Version History|Maintain meaningful commits for separate development milestones.|git log --oneline --all|Project commit history|git shortlog -sn HEAD|Commit counts by author|git rev-list --count HEAD|Total reachable commits
Project Branch Management|Organize project work using named branches.|git branch project-ui|Creates UI branch|git branch project-api|Creates API branch|git branch --list "project-*"|Project branches
Project Collaboration|Inspect project pull requests issues and automation results.|gh pr list|Open project pull requests|gh issue list|Open project issues|gh run list --limit 5|Recent workflow runs
Git Interview Fundamentals|Understand the distinction between working files index and committed history.|git diff|Working files versus index|git diff --cached|Index versus HEAD|git diff HEAD|Working files versus HEAD
Git Interview Advanced|Understand commit ancestry reference movement and branch divergence.|git merge-base main feature-ui|Common ancestor hash|git rev-list --left-right --count main...feature-ui|Commit divergence counts|git reflog -5|Recent reference movements
`);

/* ==========================================
   COMBINE ALL 30 CHAPTERS
========================================== */

export const gitChapters = [
    ch01, ch02, ch03, ch04, ch05,
    ch06, ch07, ch08, ch09, ch10,
    ch11, ch12, ch13, ch14, ch15,
    ch16, ch17, ch18, ch19, ch20,
    ch21, ch22, ch23, ch24, ch25,
    ch26, ch27, ch28, ch29, ch30
];

// Convert escaped line breaks in Markdown examples.

export const gitLessons = gitChapters
    .flat()
    .map(lesson => ({
        ...lesson,
        syntax: lesson.syntax.replace(/\\n/g, "\n"),
        code: lesson.code.replace(/\\n/g, "\n"),
        examples: lesson.examples.map(example => ({
            ...example,
            syntax: example.syntax.replace(/\\n/g, "\n"),
            code: example.code.replace(/\\n/g, "\n")
        }))
    }));

/* ==========================================
   STATISTICS AND VALIDATION
========================================== */

export const gitStatistics = {
    chapters: gitChapters.length,

    lessons: gitLessons.length,

    examples: gitLessons.reduce(
        (total, lesson) =>
            total + lesson.examples.length,
        0
    ),

    duplicateIds:
        gitLessons.length -
        new Set(
            gitLessons.map(lesson => lesson.id)
        ).size
};

if (
    gitStatistics.chapters !== 30 ||
    gitStatistics.lessons !== 180 ||
    gitStatistics.examples !== 540 ||
    gitStatistics.duplicateIds !== 0
) {
    throw new Error(
        "Git and GitHub library validation failed."
    );
}

for (const lesson of gitLessons) {
    for (const example of lesson.examples) {
        if (!example.code || !example.output) {
            throw new Error(
                `Incomplete example: ${example.title}`
            );
        }
    }
}
