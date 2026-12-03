// Update daily task progress when a checkbox changes.
const tasks = document.querySelectorAll('.task-checkbox');
const taskCount = document.getElementById('taskCount');
const taskProgress = document.getElementById('taskProgress');
const taskBar = document.getElementById('taskBar');

function updateProgress() {
    let completed = 0;

    tasks.forEach(function(task) {
        if (task.checked) {
            completed++;
        }
    });

    const percent = Math.round(completed / tasks.length * 100);

    taskCount.textContent = completed + ' / ' + tasks.length;
    taskBar.style.width = percent + '%';
    taskBar.textContent = percent + '%';
    taskProgress.setAttribute('aria-valuenow', percent);
}

tasks.forEach(function(task) {
    task.addEventListener('change', updateProgress);
});

updateProgress();