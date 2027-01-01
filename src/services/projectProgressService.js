const STORAGE_KEY = "codebook-project-progress-v1";

export function createProjectProgressService(storage) {

    if (!storage) {
        throw new Error("Account storage is required.");
    }

    function getAllProgress() {

        const records = storage.getJSON(
            STORAGE_KEY,
            []
        );

        if (
            !Array.isArray(records) ||
            records.some(record =>
                !record ||
                typeof record.projectId !== "string" ||
                !Array.isArray(record.completedTasks)
            )
        ) {
            throw new Error("Invalid project progress.");
        }

        return records;
    }

    function saveProgress(records) {

        storage.setJSON(
            STORAGE_KEY,
            records
        );

        return records;
    }

    function startProject(project) {

        const records = getAllProgress();

        if (
            records.some(record =>
                record.projectId === project.id
            )
        ) {
            return records;
        }

        const now = new Date().toISOString();

        return saveProgress([
            ...records,
            {
                projectId: project.id,
                completedTasks: [],
                startedAt: now,
                updatedAt: now
            }
        ]);
    }

    function toggleTask(project, taskId, completed) {

        const validTask = project.tasks.some(
            task => task.id === taskId
        );

        if (!validTask) {
            throw new Error("Invalid project task.");
        }

        const records = getAllProgress();

        const record = records.find(
            item => item.projectId === project.id
        );

        if (!record) {
            throw new Error("Start the project first.");
        }

        const validIds = new Set(
            project.tasks.map(task => task.id)
        );

        const tasks = new Set(
            record.completedTasks.filter(
                id => validIds.has(id)
            )
        );

        if (completed) {
            tasks.add(taskId);
        } else {
            tasks.delete(taskId);
        }

        return saveProgress(
            records.map(item => {

                if (item.projectId !== project.id) {
                    return item;
                }

                return {
                    ...item,
                    completedTasks: [...tasks],
                    updatedAt: new Date().toISOString()
                };
            })
        );
    }

    return {
        getAllProgress,
        startProject,
        toggleTask
    };
}

export function getProjectStatus(project, records) {

    const record = records.find(
        item => item.projectId === project.id
    );

    const completedIds = new Set(
        record?.completedTasks || []
    );

    const completedTasks = project.tasks
        .filter(task => completedIds.has(task.id))
        .map(task => task.id);

    const total = project.tasks.length;

    const completed = completedTasks.length;

    const percentage = total > 0
        ? Math.round(completed / total * 100)
        : 0;

    const status = !record
        ? "Not Started"
        : total > 0 && completed === total
            ? "Completed"
            : "In Progress";

    return {
        started: Boolean(record),
        completedTasks,
        completed,
        total,
        percentage,
        status
    };
}