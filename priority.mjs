export function rankReadyTasks(tasks) {
  return tasks
    .filter(task=>task.state==="ready")
    .sort((a,b)=>b.impact-a.impact);
}
