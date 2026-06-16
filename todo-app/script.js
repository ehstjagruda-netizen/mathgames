// ===== APP STATE =====
const app = {
    tasks: [],
    currentFilter: 'all',
    currentSort: 'date-desc',
    bulkMode: false,
    selectedTasks: new Set(),
    
    // Initialize app
    init() {
        this.loadFromStorage();
        this.setupEventListeners();
        this.applyTheme();
        this.render();
    },
    
    // Load tasks from localStorage
    loadFromStorage() {
        const stored = localStorage.getItem('tasks');
        if (stored) {
            try {
                this.tasks = JSON.parse(stored);
            } catch (e) {
                console.error('Error loading tasks:', e);
                this.tasks = [];
            }
        }
    },
    
    // Save tasks to localStorage
    saveToStorage() {
        localStorage.setItem('tasks', JSON.stringify(this.tasks));
        this.updateLastSaved();
    },
    
    // Setup event listeners
    setupEventListeners() {
        const taskInput = document.getElementById('task-input');
        const addBtn = document.getElementById('add-btn');
        const themeBtn = document.getElementById('theme-btn');
        const filterBtns = document.querySelectorAll('.filter-btn');
        const sortBtn = document.getElementById('sort-btn');
        const clearCompletedBtn = document.getElementById('clear-completed-btn');
        const exportBtn = document.getElementById('export-btn');
        const resetBtn = document.getElementById('reset-btn');
        const bulkComplete = document.getElementById('bulk-complete');
        const bulkDelete = document.getElementById('bulk-delete');
        const bulkCancel = document.getElementById('bulk-cancel');
        const sortOptions = document.querySelectorAll('.sort-option');
        const modalClose = document.getElementById('modal-close');
        const confirmYes = document.getElementById('confirm-yes');
        const confirmNo = document.getElementById('confirm-no');
        
        // Input events
        taskInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') this.addTask();
        });
        addBtn.addEventListener('click', () => this.addTask());
        
        // Theme toggle
        themeBtn.addEventListener('click', () => this.toggleTheme());
        
        // Filter events
        filterBtns.forEach(btn => {
            btn.addEventListener('click', (e) => {
                filterBtns.forEach(b => b.classList.remove('active'));
                e.target.closest('.filter-btn').classList.add('active');
                this.currentFilter = e.target.closest('.filter-btn').dataset.filter;
                this.render();
            });
        });
        
        // Sort events
        sortBtn.addEventListener('click', () => {
            document.getElementById('sort-modal').classList.add('active');
        });
        modalClose.addEventListener('click', () => {
            document.getElementById('sort-modal').classList.remove('active');
        });
        sortOptions.forEach(option => {
            option.addEventListener('click', () => {
                this.currentSort = option.dataset.sort;
                document.getElementById('sort-modal').classList.remove('active');
                this.render();
            });
        });
        
        // Action events
        clearCompletedBtn.addEventListener('click', () => this.clearCompleted());
        exportBtn.addEventListener('click', () => this.exportTasks());
        resetBtn.addEventListener('click', () => this.showConfirmation('Reset all tasks?', 'This action cannot be undone.', () => this.resetAll()));
        
        // Bulk actions
        bulkComplete.addEventListener('click', () => this.bulkCompleteSelected());
        bulkDelete.addEventListener('click', () => this.showConfirmation('Delete selected tasks?', '', () => this.bulkDeleteSelected()));
        bulkCancel.addEventListener('click', () => this.exitBulkMode());
        
        // Confirmation modal
        confirmNo.addEventListener('click', () => {
            document.getElementById('confirm-modal').classList.remove('active');
        });
        
        // Close modal on background click
        document.getElementById('sort-modal').addEventListener('click', (e) => {
            if (e.target === e.currentTarget) {
                e.currentTarget.classList.remove('active');
            }
        });
        document.getElementById('confirm-modal').addEventListener('click', (e) => {
            if (e.target === e.currentTarget) {
                e.currentTarget.classList.remove('active');
            }
        });
    },
    
    // Add new task
    addTask() {
        const input = document.getElementById('task-input');
        const priority = document.getElementById('priority');
        const text = input.value.trim();
        
        if (!text) {
            input.classList.add('shake');
            setTimeout(() => input.classList.remove('shake'), 300);
            return;
        }
        
        const task = {
            id: Date.now(),
            text,
            completed: false,
            priority: priority.value,
            createdAt: new Date().toISOString(),
            completedAt: null
        };
        
        this.tasks.unshift(task);
        input.value = '';
        input.focus();
        
        this.saveToStorage();
        this.render();
        this.showToast('Task added!', 'success');
    },
    
    // Toggle task completion
    toggleTask(id) {
        const task = this.tasks.find(t => t.id === id);
        if (task) {
            task.completed = !task.completed;
            task.completedAt = task.completed ? new Date().toISOString() : null;
            this.saveToStorage();
            this.render();
        }
    },
    
    // Delete a task
    deleteTask(id) {
        this.tasks = this.tasks.filter(t => t.id !== id);
        this.selectedTasks.delete(id);
        this.saveToStorage();
        this.render();
        this.showToast('Task deleted', 'success');
    },
    
    // Clear completed tasks
    clearCompleted() {
        const count = this.tasks.filter(t => t.completed).length;
        if (count === 0) {
            this.showToast('No completed tasks', 'warning');
            return;
        }
        this.tasks = this.tasks.filter(t => !t.completed);
        this.saveToStorage();
        this.render();
        this.showToast(`${count} completed task(s) removed`, 'success');
    },
    
    // Bulk operations
    toggleBulkMode() {
        this.bulkMode = !this.bulkMode;
        this.selectedTasks.clear();
        this.render();
        this.updateBulkActions();
    },
    
    toggleTaskSelection(id) {
        if (this.selectedTasks.has(id)) {
            this.selectedTasks.delete(id);
        } else {
            this.selectedTasks.add(id);
        }
        this.render();
        this.updateBulkActions();
    },
    
    bulkCompleteSelected() {
        this.selectedTasks.forEach(id => {
            const task = this.tasks.find(t => t.id === id);
            if (task && !task.completed) {
                task.completed = true;
                task.completedAt = new Date().toISOString();
            }
        });
        this.saveToStorage();
        this.exitBulkMode();
        this.showToast('Tasks completed!', 'success');
    },
    
    bulkDeleteSelected() {
        const count = this.selectedTasks.size;
        this.tasks = this.tasks.filter(t => !this.selectedTasks.has(t.id));
        this.selectedTasks.clear();
        this.saveToStorage();
        this.exitBulkMode();
        this.showToast(`${count} task(s) deleted`, 'success');
    },
    
    exitBulkMode() {
        this.bulkMode = false;
        this.selectedTasks.clear();
        this.render();
        this.updateBulkActions();
    },
    
    updateBulkActions() {
        const bulkActions = document.getElementById('bulk-actions');
        const bulkCount = document.getElementById('bulk-count');
        
        if (this.bulkMode && this.selectedTasks.size > 0) {
            bulkCount.textContent = this.selectedTasks.size;
            bulkActions.style.display = 'flex';
        } else {
            bulkActions.style.display = 'none';
        }
    },
    
    // Get filtered tasks
    getFilteredTasks() {
        let filtered = this.tasks;
        
        switch (this.currentFilter) {
            case 'active':
                filtered = filtered.filter(t => !t.completed);
                break;
            case 'completed':
                filtered = filtered.filter(t => t.completed);
                break;
            case 'high':
                filtered = filtered.filter(t => t.priority === 'high');
                break;
        }
        
        return this.sortTasks(filtered);
    },
    
    // Sort tasks
    sortTasks(tasks) {
        const sorted = [...tasks];
        
        switch (this.currentSort) {
            case 'date-asc':
                sorted.sort((a, b) => new Date(a.createdAt) - new Date(b.createdAt));
                break;
            case 'date-desc':
                sorted.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
                break;
            case 'priority':
                const priorityOrder = { high: 0, medium: 1, low: 2 };
                sorted.sort((a, b) => priorityOrder[a.priority] - priorityOrder[b.priority]);
                break;
            case 'completed':
                sorted.sort((a, b) => (a.completed === b.completed) ? 0 : a.completed ? 1 : -1);
                break;
            case 'active':
                sorted.sort((a, b) => (a.completed === b.completed) ? 0 : a.completed ? 1 : -1);
                break;
        }
        
        return sorted;
    },
    
    // Render tasks
    render() {
        const container = document.getElementById('tasks-container');
        const emptyState = document.getElementById('empty-state');
        const tasks = this.getFilteredTasks();
        
        container.innerHTML = '';
        
        if (tasks.length === 0) {
            emptyState.classList.remove('hidden');
            container.style.display = 'none';
        } else {
            emptyState.classList.add('hidden');
            container.style.display = 'flex';
            
            tasks.forEach(task => {
                const taskEl = this.createTaskElement(task);
                container.appendChild(taskEl);
            });
        }
        
        this.updateStats();
    },
    
    // Create task element
    createTaskElement(task) {
        const div = document.createElement('div');
        div.className = `task-item priority-${task.priority}`;
        if (task.completed) div.classList.add('completed');
        
        const priorityEmoji = task.priority === 'high' ? '🔴' : task.priority === 'medium' ? '🟡' : '🟢';
        const createdDate = new Date(task.createdAt);
        const formattedDate = createdDate.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
        const formattedTime = createdDate.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' });
        
        let completedAtText = '';
        if (task.completed && task.completedAt) {
            const completedDate = new Date(task.completedAt);
            completedAtText = ` · Completed ${completedDate.toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}`;
        }
        
        div.innerHTML = `
            <input 
                type="checkbox" 
                class="task-checkbox" 
                ${task.completed ? 'checked' : ''}
                data-id="${task.id}"
            >
            <div class="task-content">
                <div class="task-text">${this.escapeHtml(task.text)}</div>
                <div class="task-meta">
                    <span class="task-date">
                        <i class="fas fa-calendar"></i>
                        ${formattedDate} at ${formattedTime}${completedAtText}
                    </span>
                    <span class="task-priority-badge ${task.priority}">
                        ${priorityEmoji} ${task.priority.charAt(0).toUpperCase() + task.priority.slice(1)}
                    </span>
                </div>
            </div>
            <div class="task-actions">
                ${this.bulkMode ? `
                    <button class="task-btn select ${this.selectedTasks.has(task.id) ? 'selected' : ''}" data-id="${task.id}" title="Select">
                        <i class="fas fa-check"></i>
                    </button>
                ` : ''}
                <button class="task-btn delete" data-id="${task.id}" title="Delete">
                    <i class="fas fa-trash"></i>
                </button>
            </div>
        `;
        
        // Event listeners
        const checkbox = div.querySelector('.task-checkbox');
        checkbox.addEventListener('change', () => this.toggleTask(task.id));
        
        const deleteBtn = div.querySelector('.task-btn.delete');
        deleteBtn.addEventListener('click', () => {
            this.showConfirmation('Delete this task?', '', () => this.deleteTask(task.id));
        });
        
        if (this.bulkMode) {
            const selectBtn = div.querySelector('.task-btn.select');
            selectBtn.addEventListener('click', () => {
                this.toggleTaskSelection(task.id);
            });
        }
        
        return div;
    },
    
    // Update statistics
    updateStats() {
        const total = this.tasks.length;
        const completed = this.tasks.filter(t => t.completed).length;
        const remaining = total - completed;
        
        document.getElementById('total-count').textContent = total;
        document.getElementById('completed-count').textContent = completed;
        document.getElementById('remaining-count').textContent = remaining;
    },
    
    // Reset all tasks
    resetAll() {
        this.tasks = [];
        this.selectedTasks.clear();
        this.bulkMode = false;
        this.saveToStorage();
        this.render();
        this.showToast('All tasks cleared', 'success');
    },
    
    // Export tasks
    exportTasks() {
        const dataStr = JSON.stringify(this.tasks, null, 2);
        const dataBlob = new Blob([dataStr], { type: 'application/json' });
        const url = URL.createObjectURL(dataBlob);
        const link = document.createElement('a');
        link.href = url;
        link.download = `tasks_${new Date().toISOString().slice(0, 10)}.json`;
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        URL.revokeObjectURL(url);
        this.showToast('Tasks exported!', 'success');
    },
    
    // Theme management
    toggleTheme() {
        const isDark = document.body.classList.toggle('dark-mode');
        localStorage.setItem('theme', isDark ? 'dark' : 'light');
        this.updateThemeIcon();
    },
    
    applyTheme() {
        const theme = localStorage.getItem('theme') || 'light';
        if (theme === 'dark') {
            document.body.classList.add('dark-mode');
        }
        this.updateThemeIcon();
    },
    
    updateThemeIcon() {
        const icon = document.querySelector('#theme-btn i');
        if (document.body.classList.contains('dark-mode')) {
            icon.classList.remove('fa-moon');
            icon.classList.add('fa-sun');
        } else {
            icon.classList.remove('fa-sun');
            icon.classList.add('fa-moon');
        }
    },
    
    // Toast notifications
    showToast(message, type = 'info') {
        const toast = document.getElementById('toast');
        toast.textContent = message;
        toast.className = `toast show ${type}`;
        
        setTimeout(() => {
            toast.classList.remove('show');
        }, 3000);
    },
    
    // Confirmation dialog
    showConfirmation(title, message, onConfirm) {
        document.getElementById('confirm-title').textContent = title;
        document.getElementById('confirm-message').textContent = message;
        
        const confirmBtn = document.getElementById('confirm-yes');
        const modal = document.getElementById('confirm-modal');
        
        // Remove old listener
        const newConfirmBtn = confirmBtn.cloneNode(true);
        confirmBtn.parentNode.replaceChild(newConfirmBtn, confirmBtn);
        
        // Add new listener
        newConfirmBtn.addEventListener('click', () => {
            modal.classList.remove('active');
            onConfirm();
        });
        
        modal.classList.add('active');
    },
    
    // Update last saved time
    updateLastSaved() {
        const now = new Date();
        const minutes = now.getMinutes();
        const hours = now.getHours();
        const timeStr = `${hours.toString().padStart(2, '0')}:${minutes.toString().padStart(2, '0')}`;
        document.getElementById('last-saved').textContent = timeStr;
    },
    
    // Escape HTML
    escapeHtml(text) {
        const map = {
            '&': '&amp;',
            '<': '&lt;',
            '>': '&gt;',
            '"': '&quot;',
            "'": '&#039;'
        };
        return text.replace(/[&<>"']/g, m => map[m]);
    }
};

// Initialize app when DOM is ready
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => app.init());
} else {
    app.init();
}
