// Daily task progress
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

// Tank search and status filter
const tankSearch = document.getElementById('tankSearch');
const tankFilter = document.getElementById('tankFilter');
const tankRows = document.querySelectorAll('#tankRows tr');
const tankResults = document.getElementById('tankResults');
const noTanks = document.getElementById('noTanks');

function filterTanks() {
    const search = tankSearch.value.trim().toLowerCase();
    const status = tankFilter.value;
    let visible = 0;

    tankRows.forEach(function(row) {
        const tankName = row.cells[0].textContent;
        const species = row.cells[1].textContent;
        const tankStatus = row.dataset.status;

        const matchesSearch = (tankName + ' ' + species).toLowerCase().includes(search);
        const matchesStatus = status === 'all' || tankStatus === status;

        if (matchesSearch && matchesStatus) {
            row.hidden = false;
            visible++;
        } else {
            row.hidden = true;
        }
    });

    tankResults.textContent = 'Showing ' + visible + ' of ' + tankRows.length + ' tanks';
    noTanks.hidden = visible !== 0;
}

tankSearch.addEventListener('input', filterTanks);
tankFilter.addEventListener('change', filterTanks);

filterTanks();

// Reset daily tasks
const resetTasks = document.getElementById('resetTasks');

resetTasks.addEventListener('click', function() {
    tasks.forEach(function(task) {
        task.checked = false;
    });

    updateProgress();
});