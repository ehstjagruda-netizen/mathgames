# 📝 Task Master - To-Do List Application

A modern, feature-rich to-do list application with local storage functionality, built with vanilla HTML, CSS, and JavaScript.

## Features

### ✨ Core Features
- ✅ **Add, Edit, Delete Tasks** - Full CRUD operations
- 💾 **Local Storage** - Automatic saving without server
- 🔄 **Real-time Updates** - Instant UI synchronization
- 📊 **Live Statistics** - Task counts and completion tracking
- 🎨 **Dark/Light Mode** - Theme toggle with persistence

### 🎯 Task Management
- **Priority Levels** - Low, Medium, High with color coding
- **Filter Options** - All, Active, Completed, High Priority
- **Sort Functionality** - Multiple sorting options
- **Bulk Actions** - Select and manage multiple tasks
- **Completion Tracking** - Track when tasks are completed

### 🛠️ Advanced Features
- **Clear Completed** - Quick removal of finished tasks
- **Export Tasks** - Download tasks as JSON file
- **Reset All** - Clear everything with confirmation
- **Timestamps** - Creation and completion dates
- **Empty State** - Helpful message when no tasks exist

### 🎨 User Experience
- **Responsive Design** - Works on desktop, tablet, mobile
- **Toast Notifications** - Non-intrusive feedback messages
- **Confirmation Dialogs** - Prevent accidental deletions
- **Smooth Animations** - Polished transitions and effects
- **Keyboard Support** - Press Enter to add tasks
- **Accessibility** - Semantic HTML and ARIA labels

## Installation

1. Clone or download the repository
2. Open `index.html` in a web browser
3. Start adding tasks!

No dependencies, no installation, no build process required.

## Usage

### Adding Tasks
1. Type your task in the input field
2. Select a priority level (Low, Medium, High)
3. Press Enter or click the "Add" button

### Managing Tasks
- **Complete**: Click the checkbox next to a task
- **Delete**: Click the trash icon
- **Filter**: Use the filter buttons to show specific task types
- **Sort**: Click "Sort" to choose sorting method

### Bulk Operations
Enter bulk mode by selecting multiple tasks:
1. Click select checkboxes when they appear
2. Use bulk action buttons to complete or delete multiple tasks

### Other Actions
- **Clear Completed** - Remove all finished tasks
- **Export** - Download tasks as JSON file
- **Reset All** - Clear everything (with confirmation)
- **Theme** - Toggle dark/light mode

## Data Storage

All tasks are stored in browser's localStorage:
- **Key**: `tasks`
- **Format**: JSON array
- **Persistence**: Data survives browser refresh
- **Limit**: ~5-10MB per domain (varies by browser)

### Storage Schema
```json
{
  "id": 1234567890,
  "text": "Task description",
  "completed": false,
  "priority": "medium",
  "createdAt": "2024-01-15T10:30:00.000Z",
  "completedAt": null
}
```

## Sorting Options

- **Newest First** - Most recently added tasks first
- **Oldest First** - Earliest tasks first
- **By Priority** - High → Medium → Low
- **Completed First** - Finished tasks appear first
- **Active First** - Incomplete tasks appear first

## Themes

### Light Mode (Default)
- Clean white interface
- Easy on the eyes for daytime use
- Optimized for reading

### Dark Mode
- Easy-to-read dark interface
- Reduces eye strain in low-light environments
- Saves battery on OLED screens

Theme preference is saved to localStorage.

## Keyboard Shortcuts

- **Enter** - Add new task (when input is focused)
- **Tab** - Navigate between elements
- **Escape** - Close modals (in most cases)

## Statistics

The app displays three key metrics:
- **Total** - All tasks in the current view
- **Completed** - Finished tasks
- **Remaining** - Active incomplete tasks

## Browser Compatibility

- ✅ Chrome/Chromium (latest)
- ✅ Firefox (latest)
- ✅ Safari (latest)
- ✅ Edge (latest)
- ✅ Mobile browsers (iOS Safari, Chrome Mobile)

## Technical Details

### Built With
- **HTML5** - Semantic markup
- **CSS3** - Grid, Flexbox, animations, transitions
- **JavaScript (ES6+)** - Vanilla JS, no frameworks
- **LocalStorage API** - Browser data persistence
- **Font Awesome** - Icon library
- **Google Fonts (Poppins)** - Typography

### File Structure
```
todo-app/
├── index.html      # HTML structure
├── styles.css      # All styling
├── script.js       # Application logic
└── README.md       # This file
```

### Code Organization

The JavaScript uses a single `app` object containing:
- **State Management** - `tasks`, `currentFilter`, `currentSort`
- **Data Operations** - Add, delete, filter, sort
- **UI Rendering** - Create and update task elements
- **Storage** - Save/load from localStorage
- **Utilities** - Theme, notifications, confirmations

## Tips & Tricks

1. **Backup Your Tasks** - Use the Export button to save tasks as JSON
2. **Organize by Priority** - Use priority levels to focus on important tasks
3. **Bulk Delete** - Select multiple tasks and delete at once
4. **Dark Mode at Night** - Switch to dark mode for comfortable viewing
5. **Check Timestamps** - See exactly when tasks were created and completed

## Limitations

- **No Cloud Sync** - Data is local-only, not synced across devices
- **Limited Storage** - Depends on browser's localStorage quota
- **No Reminders** - Tasks don't have notifications or due dates
- **No Collaboration** - Single-user only
- **No Rich Text** - Tasks are plain text only

## Future Enhancements

Potential features for future versions:
- Due dates and reminders
- Recurring tasks
- Task categories/projects
- Cloud synchronization
- Drag-and-drop reordering
- Task notes and descriptions
- Estimated time tracking
- Progress visualization
- Browser notifications
- Import/Export CSV

## Troubleshooting

### Tasks Not Saving?
- Check if localStorage is enabled in your browser
- Verify you have enough storage space
- Try clearing browser cache

### Tasks Lost After Refresh?
- Ensure localStorage is not disabled
- Check browser privacy settings
- Try using a different browser

### Export Button Not Working?
- Check browser download permissions
- Verify pop-ups are not blocked
- Try right-clicking to "Save As"

## Performance

- **Load Time** - Instant (all local)
- **Save Time** - < 10ms
- **App Size** - ~50KB (HTML + CSS + JS)
- **Memory Usage** - Minimal (depends on task count)

## Privacy

- ✅ **No Data Collection** - All data stays on your device
- ✅ **No Tracking** - No analytics or user tracking
- ✅ **No Ads** - Completely ad-free
- ✅ **Open Source** - Code is transparent and reviewable

## License

Free to use, modify, and distribute.

## Credits

- Icons: [Font Awesome](https://fontawesome.com/)
- Font: [Google Fonts - Poppins](https://fonts.google.com/specimen/Poppins)
- Inspiration: Modern productivity tools

## Support

For issues or suggestions, please refer to the source repository.

---

**Enjoy using Task Master! 🚀**
