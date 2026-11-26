import { useState } from 'react';
import Box from '@mui/material/Box';
import Card from '@mui/material/Card';
import Typography from '@mui/material/Typography';
import Chip from '@mui/material/Chip';
import AvatarGroup from '@mui/material/AvatarGroup';
import LinearProgress from '@mui/material/LinearProgress';
import IconButton from '@mui/material/IconButton';
import Button from '@mui/material/Button';
import TextField from '@mui/material/TextField';
import { alpha } from '@mui/material/styles';
import AddRounded from '@mui/icons-material/AddRounded';
import CalendarTodayRounded from '@mui/icons-material/CalendarTodayRounded';
import PageHeader from '@/components/common/PageHeader';
import UserAvatar from '@/components/common/UserAvatar';
import { tasks as initialTasks } from '@/data/mock';
import { useNotify } from '@/context/NotificationContext';

const COLUMNS = [
  { id: 'todo', title: 'To do', color: 'info' },
  { id: 'inProgress', title: 'In progress', color: 'warning' },
  { id: 'review', title: 'In review', color: 'secondary' },
  { id: 'done', title: 'Done', color: 'success' },
];
const priorityColor = { High: 'error', Medium: 'warning', Low: 'success' };

function TaskCard({ task, onDragStart }) {
  return (
    <Card
      draggable
      onDragStart={(e) => onDragStart(e, task.id)}
      sx={{ p: 2, cursor: 'grab', '&:active': { cursor: 'grabbing' }, transition: 'box-shadow .2s', '&:hover': { boxShadow: (t) => t.customShadows.dropdown } }}
    >
      <Box sx={{ display: 'flex', gap: 1, mb: 1.5 }}>
        <Chip size="small" label={task.tag} variant="outlined" />
        <Chip
          size="small"
          label={task.priority}
          sx={(t) => ({ color: `${priorityColor[task.priority]}.main`, bgcolor: alpha(t.palette[priorityColor[task.priority]].main, 0.12) })}
        />
      </Box>
      <Typography variant="subtitle2" sx={{ mb: 1.5 }}>
        {task.title}
      </Typography>
      {task.progress > 0 && task.progress < 100 && (
        <Box sx={{ mb: 1.5 }}>
          <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 0.5 }}>
            <Typography variant="caption" color="text.secondary">
              Progress
            </Typography>
            <Typography variant="caption">{task.progress}%</Typography>
          </Box>
          <LinearProgress variant="determinate" value={task.progress} sx={{ height: 4 }} />
        </Box>
      )}
      <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5, color: 'text.secondary' }}>
          <CalendarTodayRounded sx={{ fontSize: 14 }} />
          <Typography variant="caption">{task.due}</Typography>
        </Box>
        <AvatarGroup max={3} sx={{ '& .MuiAvatar-root': { width: 26, height: 26, fontSize: 11, border: 2, borderColor: 'background.paper' } }}>
          {task.assignees.map((a) => (
            <UserAvatar key={a} name={a} size={26} />
          ))}
        </AvatarGroup>
      </Box>
    </Card>
  );
}

/** Simple drag-and-drop board using native HTML5 drag events (no extra library). */
export default function Kanban() {
  const notify = useNotify();
  const [board, setBoard] = useState(initialTasks);
  const [over, setOver] = useState(null);
  const [adding, setAdding] = useState(null);
  const [draft, setDraft] = useState('');

  const onDragStart = (e, id) => e.dataTransfer.setData('text/plain', id);
  const onDrop = (e, colId) => {
    e.preventDefault();
    setOver(null);
    const id = e.dataTransfer.getData('text/plain');
    setBoard((b) => {
      const from = Object.keys(b).find((k) => b[k].some((t) => t.id === id));
      if (!from || from === colId) return b;
      const task = b[from].find((t) => t.id === id);
      const moved = { ...task, progress: colId === 'done' ? 100 : colId === 'todo' ? 0 : task.progress || 10 };
      return { ...b, [from]: b[from].filter((t) => t.id !== id), [colId]: [moved, ...b[colId]] };
    });
  };

  const addTask = (colId) => {
    if (!draft.trim()) return setAdding(null);
    const task = { id: `t${Date.now()}`, title: draft, tag: 'General', priority: 'Medium', due: 'Dec 15', assignees: ['Olivia Bennett'], progress: 0 };
    setBoard((b) => ({ ...b, [colId]: [...b[colId], task] }));
    setDraft('');
    setAdding(null);
    notify('Task created.');
  };

  return (
    <>
      <PageHeader
        title="Kanban board"
        subtitle="Drag cards between columns to update their status."
        breadcrumbs={[{ label: 'Home', to: '/dashboard' }, { label: 'Kanban' }]}
      />
      <Box sx={{ display: 'grid', gridAutoFlow: 'column', gridAutoColumns: { xs: '85%', sm: '320px', xl: '1fr' }, gap: 3, overflowX: 'auto', pb: 2 }}>
        {COLUMNS.map((col) => (
          <Box
            key={col.id}
            onDragOver={(e) => {
              e.preventDefault();
              setOver(col.id);
            }}
            onDragLeave={() => setOver(null)}
            onDrop={(e) => onDrop(e, col.id)}
            sx={(t) => ({
              p: 2,
              borderRadius: '16px',
              bgcolor: over === col.id ? alpha(t.palette.primary.main, 0.08) : alpha(t.palette.text.primary, 0.03),
              border: 2,
              borderStyle: 'dashed',
              borderColor: over === col.id ? 'primary.main' : 'transparent',
              transition: 'all .2s',
              minHeight: 480,
            })}
          >
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 2 }}>
              <Box sx={{ width: 10, height: 10, borderRadius: '50%', bgcolor: `${col.color}.main` }} />
              <Typography variant="subtitle1" sx={{ fontWeight: 600, flex: 1 }}>
                {col.title}
              </Typography>
              <Chip size="small" label={board[col.id].length} />
              <IconButton size="small" onClick={() => setAdding(col.id)} aria-label={`Add task to ${col.title}`}>
                <AddRounded fontSize="small" />
              </IconButton>
            </Box>
            <Box sx={{ display: 'grid', gap: 2 }}>
              {board[col.id].map((task) => (
                <TaskCard key={task.id} task={task} onDragStart={onDragStart} />
              ))}
              {adding === col.id ? (
                <Card sx={{ p: 1.5 }}>
                  <TextField autoFocus fullWidth size="small" placeholder="Task title" value={draft} onChange={(e) => setDraft(e.target.value)} onKeyDown={(e) => e.key === 'Enter' && addTask(col.id)} />
                  <Box sx={{ display: 'flex', gap: 1, mt: 1.5 }}>
                    <Button size="small" variant="contained" onClick={() => addTask(col.id)}>
                      Add
                    </Button>
                    <Button size="small" color="inherit" onClick={() => setAdding(null)}>
                      Cancel
                    </Button>
                  </Box>
                </Card>
              ) : (
                <Button startIcon={<AddRounded />} color="inherit" sx={{ color: 'text.secondary', justifyContent: 'flex-start' }} onClick={() => setAdding(col.id)}>
                  Add task
                </Button>
              )}
            </Box>
          </Box>
        ))}
      </Box>
    </>
  );
}
