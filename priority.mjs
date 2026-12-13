export function rankReadyTasks(tasks) {
  return tasks
    .filter(task =>
      task.state === "ready" &&
      task.dependenciesMet === true &&
      Number.isFinite(task.expectedValue) && task.expectedValue > 0
    )
    .sort((a, b) =>
      b.expectedValue - a.expectedValue ||
      b.impact - a.impact ||
      (a.id < b.id ? -1 : a.id > b.id ? 1 : 0)
    );
}
