# Multi-Select Tool Filter & Linux Commands - Feature Update

## Date: 2026-02-13

## New Features Added

### 1. ✅ Multi-Select Tool Filter

**Feature:** Select multiple tools simultaneously to practice specific combinations.

**Examples:**
- Select **Kubernetes + Docker** → Only shows K8s and Docker commands
- Select **Terraform + AWS CLI + Azure CLI** → Only shows cloud IaC commands
- Select **Git + GitHub CLI + GitLab CLI** → Only shows version control commands
- Select **All Tools** → Shows commands from all tools

**How It Works:**

#### UI Components:
1. **Dropdown with Checkboxes** - Click tools to select/deselect
2. **Select All Button** - Quickly select all tools
3. **Clear All Button** - Clear all selections
4. **Visual Tags** - Shows selected tools as removable tags
5. **Smart Display** - Shows count when multiple selected (e.g., "3 tools selected")

#### Implementation:
```typescript
// State changed from single tool to array
const [selectedTools, setSelectedTools] = useState<string[]>([]);

// Filtering logic supports multiple tools
const getFilteredCommand = useCallback(() => {
    let commands = devopsCommands;

    // Filter by tools (multi-select)
    if (selectedTools.length > 0) {
        commands = commands.filter(cmd => selectedTools.includes(cmd.tool));
    }

    // Then filter by difficulty
    if (selectedDifficulty !== 'all') {
        commands = commands.filter(cmd => cmd.difficulty === selectedDifficulty);
    }

    return commands[Math.floor(Math.random() * commands.length)];
}, [selectedTools, selectedDifficulty]);
```

#### UI Features:
- **Checkmarks** - Visual indication of selected tools
- **Highlight** - Selected tools highlighted in primary color
- **Tags** - Selected tools shown as removable tags below dropdown
- **Click Outside** - Dropdown closes when clicking outside
- **Smooth Animations** - Transitions for all interactions

---

### 2. ✅ Linux Commands Added

**Added:** 10 essential Linux commands for system administration and DevOps tasks.

#### Commands List:

| Command | Difficulty | Description | Example |
|---------|-----------|-------------|---------|
| `grep -r "error" /var/log/` | Easy | Search for text in files recursively | `grep -r "failed" /var/log/` |
| `find /var/log -name "*.log" -mtime +7 -delete` | Hard | Find and delete old log files | `find /tmp -name "*.tmp" -mtime +30 -delete` |
| `tar -czf backup.tar.gz /home/user/` | Medium | Create compressed archive | `tar -czf app-backup.tar.gz /var/www/` |
| `chmod 755 script.sh` | Easy | Change file permissions | `chmod 755 deploy.sh` |
| `chown -R www-data:www-data /var/www/` | Medium | Change file ownership recursively | `chown -R nginx:nginx /var/www/html/` |
| `df -h` | Easy | Display disk space usage | `df -h` |
| `top -u username` | Easy | Monitor processes for specific user | `top -u nginx` |
| `netstat -tulpn \| grep LISTEN` | Medium | Show listening ports | `netstat -tulpn \| grep LISTEN` |
| `rsync -avz /source/ user@remote:/destination/` | Hard | Sync files to remote server | `rsync -avz /var/www/ backup@server:/backups/` |
| `awk '{print $1}' access.log \| sort \| uniq -c \| sort -rn \| head -10` | Hard | Analyze log file for top IPs | `awk '{print $1}' nginx.log \| sort \| uniq -c \| sort -rn \| head -10` |

**Total Tools Now:** 31 tools (was 30)
**Total Commands Now:** 162 commands (was 152)

---

## Usage Examples

### Example 1: Practice Container Tools
1. Click tool dropdown
2. Select **Kubernetes**
3. Select **Docker**
4. Select **Podman**
5. Click "New Command"
6. → Only shows commands from these 3 container tools

### Example 2: Practice Cloud Providers
1. Click tool dropdown
2. Click "Clear All" (if any selected)
3. Select **AWS CLI**
4. Select **Azure CLI**
5. Select **Google Cloud CLI**
6. Select difficulty: **Medium**
7. → Only shows medium difficulty cloud commands

### Example 3: Practice Linux + System Tools
1. Select **Linux**
2. Select **systemctl**
3. Select **Nginx**
4. → Practice system administration commands

### Example 4: Practice Everything
1. Click "Select All" or leave empty
2. → Shows commands from all 31 tools

---

## UI/UX Improvements

### Multi-Select Dropdown
```tsx
// Visual structure:
┌─────────────────────────────┐
│ [Select All] [Clear All]    │ ← Quick actions
├─────────────────────────────┤
│ ☑ Kubernetes                │ ← Checked
│ ☑ Docker                    │ ← Checked
│ ☐ Git                       │
│ ☐ Terraform                 │
│ ☑ Linux                     │ ← Checked
│ ☐ AWS CLI                   │
│ ...                         │
└─────────────────────────────┘
```

### Selected Tools Tags
```tsx
// When tools are selected:
Filter: [3 tools selected ▼] [all ▼] [New Command]
        [Kubernetes ×] [Docker ×] [Linux ×]
        ↑ Click × to remove
```

### Smart Display Text
- **0 selected** → "All Tools"
- **1 selected** → Shows tool name (e.g., "Kubernetes")
- **2+ selected** → Shows count (e.g., "3 tools selected")
- **All selected** → "All Tools"

---

## Technical Details

### Files Modified

1. **`/lib/devops-commands.ts`**
   - Added 10 Linux commands
   - Total commands: 162

2. **`/components/tool-selector.tsx`**
   - Complete rewrite for multi-select
   - Added checkboxes
   - Added Select All / Clear All
   - Added visual tags
   - Added click-outside detection

3. **`/components/typing-practice.tsx`**
   - Changed `selectedTool` (string) → `selectedTools` (string[])
   - Updated filtering logic for multi-select
   - Updated props passed to ToolSelector

### State Management
```typescript
// Before (single select):
const [selectedTool, setSelectedTool] = useState('All Tools');

// After (multi-select):
const [selectedTools, setSelectedTools] = useState<string[]>([]);
```

### Filtering Logic
```typescript
// Multi-select filter:
if (selectedTools.length > 0) {
    commands = commands.filter(cmd => selectedTools.includes(cmd.tool));
}
// Empty array = show all tools
// Array with tools = show only those tools
```

---

## Benefits

### For Learning
- **Focused Practice** - Practice specific tool combinations
- **Skill Building** - Build expertise in related tools together
- **Flexibility** - Mix and match tools as needed

### For Workflow
- **Real-World Scenarios** - Practice tools you use together
- **Custom Sets** - Create your own practice sets
- **Progressive Learning** - Start with one tool, add more as you improve

### Common Combinations
- **Container Stack**: Kubernetes + Docker + Helm
- **Cloud IaC**: Terraform + AWS CLI + Azure CLI
- **CI/CD**: Jenkins + GitHub CLI + ArgoCD
- **Monitoring**: Prometheus + Grafana
- **System Admin**: Linux + systemctl + Nginx

---

## Testing Checklist

- [x] Multi-select works correctly
- [x] Select All selects all tools
- [x] Clear All clears all selections
- [x] Individual tool toggle works
- [x] Tags display correctly
- [x] Tag removal works
- [x] Filtering works with multiple tools
- [x] Filtering works with tools + difficulty
- [x] Linux commands added
- [x] Linux commands have examples
- [x] Click outside closes dropdown
- [x] Visual feedback for selected tools

---

## Future Enhancements

- [ ] Save favorite tool combinations
- [ ] Quick presets (e.g., "Container Tools", "Cloud Providers")
- [ ] Tool categories (e.g., "All Cloud Tools")
- [ ] Search/filter tools in dropdown
- [ ] Keyboard navigation in dropdown
- [ ] More Linux commands (networking, security, etc.)

---

## How to Use

### Basic Multi-Select
1. Click the tool dropdown
2. Click on tools to select/deselect (checkmarks appear)
3. Click outside or start typing to close
4. Selected tools shown as tags below

### Quick Actions
- **Select All** - Click "Select All" button in dropdown
- **Clear All** - Click "Clear All" button in dropdown
- **Remove One** - Click × on any tag

### Combining with Difficulty
1. Select your tools (e.g., Kubernetes + Docker)
2. Select difficulty (e.g., Hard)
3. Click "New Command"
4. → Only shows hard commands from Kubernetes and Docker

---

## Performance

- No performance impact
- Filtering is still O(n) with small dataset
- Multi-select adds minimal overhead
- Smooth animations maintained

---

## Browser Compatibility

- ✅ All modern browsers
- ✅ Click-outside detection works everywhere
- ✅ Smooth scrolling in dropdown
- ✅ Responsive design maintained
