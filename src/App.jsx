import { useState, useId } from "react";

import Badge    from "./components/badge/Badge.jsx";
import Button   from "./components/button/Button.jsx";
import Card     from "./components/card/Card.jsx";
import Dropdown from "./components/dropdown/Dropdown.jsx";
import Modal    from "./components/modal/Modal.jsx";
import "./App.css";

// ─────────────────────────────────────────────────────────────────────────────
// SEED DATA
// ─────────────────────────────────────────────────────────────────────────────
const INITIAL_TASKS = [
  {
    id: 1,
    title: "Redesign onboarding flow",
    description: "Update the new-user walkthrough screens to match the refreshed brand guidelines and improve step completion rates.",
    status: "info",
    statusLabel: "In Progress",
    priority: "High",
    assignee: "Maya R.",
    due: "2025-07-18",
  },
  {
    id: 2,
    title: "Fix checkout payment bug",
    description: "Card payments intermittently fail on Safari 17. Reproduce the issue and push a fix to staging before end of sprint.",
    status: "error",
    statusLabel: "Blocked",
    priority: "Critical",
    assignee: "Leon T.",
    due: "2025-07-10",
  },
  {
    id: 3,
    title: "Write Q3 release notes",
    description: "Compile the full list of shipped features and known issues, then publish to the documentation portal and customer newsletter.",
    status: "success",
    statusLabel: "Done",
    priority: "Medium",
    assignee: "Priya N.",
    due: "2025-07-05",
  },
  {
    id: 4,
    title: "Audit design token usage",
    description: "Scan the codebase for hard-coded colours and spacing values. Replace all instances with the correct CSS custom properties.",
    status: "warning",
    statusLabel: "Review",
    priority: "Medium",
    assignee: "Sam K.",
    due: "2025-07-22",
  },
  {
    id: 5,
    title: "Set up CI pipeline",
    description: "Configure GitHub Actions to run lint, unit tests, and a Lighthouse CI check on every pull request targeting main.",
    status: "info",
    statusLabel: "In Progress",
    priority: "High",
    assignee: "Maya R.",
    due: "2025-07-30",
  },
  {
    id: 6,
    title: "Draft accessibility audit report",
    description: "Document WCAG 2.2 gaps found during the last manual review cycle and produce a prioritised remediation backlog.",
    status: "success",
    statusLabel: "Done",
    priority: "Low",
    assignee: "Priya N.",
    due: "2025-06-28",
  },
];

const STATUS_OPTIONS   = ["All", "In Progress", "Blocked", "Review", "Done"];
const PRIORITY_OPTIONS = ["All Priorities", "Critical", "High", "Medium", "Low"];

// ─────────────────────────────────────────────────────────────────────────────
// HELPERS
// ─────────────────────────────────────────────────────────────────────────────
function priorityBadgeVariant(p) {
  return { Critical: "error", High: "warning", Medium: "info", Low: "success" }[p] ?? "info";
}

// ─────────────────────────────────────────────────────────────────────────────
// TASK FORM  (inside "New Task" modal)
// ─────────────────────────────────────────────────────────────────────────────
function TaskForm({ onSubmit, onCancel }) {
  const uid = useId();
  const [fields, setFields] = useState({
    title: "", description: "", priority: "Medium", assignee: "", due: "",
  });
  const [errors, setErrors] = useState({});

  const set = (k) => (e) => {
    setFields((f) => ({ ...f, [k]: e.target.value }));
    setErrors((er) => ({ ...er, [k]: "" }));
  };

  const validate = () => {
    const e = {};
    if (!fields.title.trim())    e.title    = "Title is required.";
    if (!fields.assignee.trim()) e.assignee = "Assignee is required.";
    if (!fields.due)             e.due      = "Due date is required.";
    return e;
  };

  const handleSubmit = (ev) => {
    ev.preventDefault();
    const e = validate();
    if (Object.keys(e).length) { setErrors(e); return; }
    onSubmit(fields);
  };

  const titleId    = `${uid}-title`;
  const descId     = `${uid}-desc`;
  const assigneeId = `${uid}-assignee`;
  const dueId      = `${uid}-due`;
  const prioId     = `${uid}-priority`;

  return (
    <form className="task-form" onSubmit={handleSubmit} noValidate aria-label="New task form">

      <div className="task-form__field">
        <label className="task-form__label" htmlFor={titleId}>
          Task title <span aria-hidden="true">*</span>
        </label>
        <input
          id={titleId}
          className={`task-form__input${errors.title ? " task-form__input--error" : ""}`}
          type="text"
          placeholder="e.g. Update landing page copy"
          value={fields.title}
          onChange={set("title")}
          aria-describedby={errors.title ? `${titleId}-err` : undefined}
          aria-invalid={!!errors.title}
          required
        />
        {errors.title && (
          <span id={`${titleId}-err`} className="task-form__error" role="alert">{errors.title}</span>
        )}
      </div>

      <div className="task-form__field">
        <label className="task-form__label" htmlFor={descId}>Description</label>
        <textarea
          id={descId}
          className="task-form__input task-form__textarea"
          placeholder="What needs to be done?"
          value={fields.description}
          onChange={set("description")}
          rows={3}
        />
      </div>

      <div className="task-form__field">
        <label className="task-form__label" htmlFor={prioId}>Priority</label>
        <select
          id={prioId}
          className="task-form__input task-form__select"
          value={fields.priority}
          onChange={set("priority")}
        >
          {["Critical", "High", "Medium", "Low"].map((p) => (
            <option key={p} value={p}>{p}</option>
          ))}
        </select>
      </div>

      <div className="task-form__field">
        <label className="task-form__label" htmlFor={assigneeId}>
          Assignee <span aria-hidden="true">*</span>
        </label>
        <input
          id={assigneeId}
          className={`task-form__input${errors.assignee ? " task-form__input--error" : ""}`}
          type="text"
          placeholder="e.g. Alex M."
          value={fields.assignee}
          onChange={set("assignee")}
          aria-describedby={errors.assignee ? `${assigneeId}-err` : undefined}
          aria-invalid={!!errors.assignee}
          required
        />
        {errors.assignee && (
          <span id={`${assigneeId}-err`} className="task-form__error" role="alert">{errors.assignee}</span>
        )}
      </div>

      <div className="task-form__field">
        <label className="task-form__label" htmlFor={dueId}>
          Due date <span aria-hidden="true">*</span>
        </label>
        <input
          id={dueId}
          className={`task-form__input${errors.due ? " task-form__input--error" : ""}`}
          type="date"
          value={fields.due}
          onChange={set("due")}
          aria-describedby={errors.due ? `${dueId}-err` : undefined}
          aria-invalid={!!errors.due}
          required
        />
        {errors.due && (
          <span id={`${dueId}-err`} className="task-form__error" role="alert">{errors.due}</span>
        )}
      </div>

      <div className="task-form__actions">
        <Button variant="secondary" onClick={onCancel} type="button">Cancel</Button>
        <Button variant="primary"   type="submit">Create Task</Button>
      </div>
    </form>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// TASK CARD
// Layout: [Actions dropdown | badges] at top, Card body in middle, meta at bottom.
// z-index is reversed per card index so the first card's dropdown always renders
// above the card(s) below it — fixes the clipping bug entirely.
// ─────────────────────────────────────────────────────────────────────────────
function TaskCard({ task, index, total, onViewDetail, onStatusChange, onDelete }) {
  const dropdownItems = [
    { label: "Mark In Progress", onClick: () => onStatusChange(task.id, "info",    "In Progress") },
    { label: "Mark Review",      onClick: () => onStatusChange(task.id, "warning", "Review")      },
    { label: "Mark Done",        onClick: () => onStatusChange(task.id, "success", "Done")        },
    { label: "Mark Blocked",     onClick: () => onStatusChange(task.id, "error",   "Blocked"),    dividerAbove: true },
    { label: "Delete task",      onClick: () => onDelete(task.id),                                dividerAbove: true },
  ];

  return (
    <article
      className="task-card"
      aria-label={`Task: ${task.title}`}
      style={{ zIndex: total - index }}
    >
      {/* Top bar: Actions dropdown right-aligned, badges left */}
      <div className="task-card__topbar">
        <div className="task-card__badges">
          <Badge variant={task.status} live>{task.statusLabel}</Badge>
          <Badge variant={priorityBadgeVariant(task.priority)}>{task.priority}</Badge>
        </div>
        <Dropdown label="Actions" items={dropdownItems} />
      </div>

      {/* Reusable Card: title + description + CTA */}
      <Card
        title={task.title}
        description={task.description}
        cta={{
          label: "View details",
          variant: "secondary",
          size: "sm",
          onClick: () => onViewDetail(task),
          ariaLabel: `View details for ${task.title}`,
        }}
      />

      {/* Meta: plain-text labels, no emoji guesswork */}
      <dl className="task-card__meta">
        <div className="task-card__meta-row">
          <dt className="task-card__meta-label">Assigned to</dt>
          <dd className="task-card__meta-value">{task.assignee}</dd>
        </div>
        <div className="task-card__meta-row">
          <dt className="task-card__meta-label">Due date</dt>
          <dd className="task-card__meta-value">
            <time dateTime={task.due}>{task.due}</time>
          </dd>
        </div>
      </dl>
    </article>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// APP
// ─────────────────────────────────────────────────────────────────────────────
export default function App() {
  const searchId = useId();

  const [tasks,          setTasks]          = useState(INITIAL_TASKS);
  const [search,         setSearch]         = useState("");
  const [statusFilter,   setStatusFilter]   = useState("All");
  const [priorityFilter, setPriorityFilter] = useState("All Priorities");
  const [newTaskOpen,    setNewTaskOpen]    = useState(false);
  const [detailTask,     setDetailTask]     = useState(null);
  const [toastMsg,       setToastMsg]       = useState(null);
  const [isSubmitting,   setIsSubmitting]   = useState(false);

  const toast = (msg) => {
    setToastMsg(msg);
    setTimeout(() => setToastMsg(null), 3000);
  };

  const handleCreateTask = (fields) => {
    setIsSubmitting(true);
    setTimeout(() => {
      setTasks((t) => [{
        id:          Date.now(),
        title:       fields.title,
        description: fields.description,
        status:      "info",
        statusLabel: "In Progress",
        priority:    fields.priority,
        assignee:    fields.assignee,
        due:         fields.due,
      }, ...t]);
      setNewTaskOpen(false);
      setIsSubmitting(false);
      toast("Task created successfully.");
    }, 900);
  };

  const handleStatusChange = (id, status, statusLabel) => {
    setTasks((ts) => ts.map((t) => t.id === id ? { ...t, status, statusLabel } : t));
    toast(`Status updated to "${statusLabel}".`);
  };

  const handleDelete = (id) => {
    setTasks((ts) => ts.filter((t) => t.id !== id));
    if (detailTask?.id === id) setDetailTask(null);
    toast("Task deleted.");
  };

  const filtered = tasks.filter((t) => {
    const q = search.toLowerCase();
    return (
      (t.title.toLowerCase().includes(q) || t.assignee.toLowerCase().includes(q)) &&
      (statusFilter   === "All"            || t.statusLabel === statusFilter) &&
      (priorityFilter === "All Priorities" || t.priority    === priorityFilter)
    );
  });

  const statusDropdownItems   = STATUS_OPTIONS.map((s)   => ({ label: s, onClick: () => setStatusFilter(s)   }));
  const priorityDropdownItems = PRIORITY_OPTIONS.map((p) => ({ label: p, onClick: () => setPriorityFilter(p) }));
  const filtersActive = statusFilter !== "All" || priorityFilter !== "All Priorities" || search;
  const clearFilters  = () => { setStatusFilter("All"); setPriorityFilter("All Priorities"); setSearch(""); };

  return (
    <div className="app">

      <a href="#main-content" className="skip-link">Skip to main content</a>

      {/* ── Header ─────────────────────────────────────────────────────────── */}
      <header className="app-header" role="banner">
        <div className="app-header__inner">
          <div className="app-header__brand">
            <h1 className="app-header__title">Task Dashboard</h1>
          </div>
          <Button
            variant="primary"
            onClick={() => setNewTaskOpen(true)}
            aria-label="Create a new task"
          >
            + New Task
          </Button>
        </div>
      </header>

      {/* ── Main ───────────────────────────────────────────────────────────── */}
      <main id="main-content" className="app-main">

        {/* Filter / search bar */}
        <section className="filter-bar" aria-label="Filter tasks">
          <div className="filter-bar__search">
            <svg
              className="filter-bar__search-icon"
              aria-hidden="true"
              width="16" height="16" viewBox="0 0 16 16" fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <circle cx="6.5" cy="6.5" r="4.5" stroke="currentColor" strokeWidth="1.5"/>
              <path d="M10 10L14 14" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
            </svg>
            <input
              id={searchId}
              className="filter-bar__input"
              type="search"
              placeholder="Search by title or assignee…"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              aria-label="Search tasks by title or assignee"
            />
          </div>

          <div className="filter-bar__dropdowns">
            <Dropdown
              label={statusFilter === "All" ? "All Statuses" : statusFilter}
              items={statusDropdownItems}
            />
            <Dropdown
              label={priorityFilter}
              items={priorityDropdownItems}
            />
            {filtersActive && (
              <Button variant="secondary" onClick={clearFilters} aria-label="Clear all filters">
                Clear filters
              </Button>
            )}
          </div>
        </section>

        {/* Task count — plain text, unambiguous */}
        <p className="task-count" aria-live="polite">
          Showing <strong>{filtered.length}</strong> of <strong>{tasks.length}</strong> tasks
        </p>

        {/* Task grid */}
        <section
          className="task-grid-section"
          aria-label="Task list"
          aria-live="polite"
          aria-atomic="false"
        >
          {filtered.length > 0 ? (
            <div className="task-grid">
              {filtered.map((task, index) => (
                <TaskCard
                  key={task.id}
                  task={task}
                  index={index}
                  total={filtered.length}
                  onViewDetail={setDetailTask}
                  onStatusChange={handleStatusChange}
                  onDelete={handleDelete}
                />
              ))}
            </div>
          ) : (
            <div className="empty-state" role="status">
              <p className="empty-state__heading">No tasks found</p>
              <p className="empty-state__sub">Try adjusting your filters or search term.</p>
              <Button variant="secondary" onClick={clearFilters}>Clear filters</Button>
            </div>
          )}
        </section>

      </main>

      {/* ── New Task Modal ──────────────────────────────────────────────────── */}
      <Modal
        open={newTaskOpen}
        onClose={() => !isSubmitting && setNewTaskOpen(false)}
        mode="modal"
        size="md"
        title="Create New Task"
        description="Fill in the details below. Fields marked * are required."
        preventBackdropClose={isSubmitting}
      >
        <TaskForm
          onSubmit={handleCreateTask}
          onCancel={() => setNewTaskOpen(false)}
        />
      </Modal>

      {/* ── Task Detail Drawer ──────────────────────────────────────────────── */}
      <Modal
        open={!!detailTask}
        onClose={() => setDetailTask(null)}
        mode="drawer"
        placement="right"
        size="md"
        title={detailTask?.title ?? ""}
        description={detailTask?.description ?? ""}
        footer={
          detailTask && (
            <>
              <Button variant="secondary" onClick={() => setDetailTask(null)}>Close</Button>
              <Button
                variant="primary"
                onClick={() => { handleDelete(detailTask.id); setDetailTask(null); }}
                aria-label={`Delete task: ${detailTask?.title}`}
              >
                Delete Task
              </Button>
            </>
          )
        }
      >
        {detailTask && (
          <div className="detail-body">
            <div className="detail-body__row">
              <span className="detail-body__label">Status</span>
              <Badge variant={detailTask.status}>{detailTask.statusLabel}</Badge>
            </div>
            <div className="detail-body__row">
              <span className="detail-body__label">Priority</span>
              <Badge variant={priorityBadgeVariant(detailTask.priority)}>{detailTask.priority}</Badge>
            </div>
            <div className="detail-body__row">
              <span className="detail-body__label">Assigned to</span>
              <span className="detail-body__value">{detailTask.assignee}</span>
            </div>
            <div className="detail-body__row">
              <span className="detail-body__label">Due date</span>
              <span className="detail-body__value">
                <time dateTime={detailTask.due}>{detailTask.due}</time>
              </span>
            </div>
            <div className="detail-body__section">
              <p className="detail-body__label">Change status</p>
              <Dropdown
                label="Update status"
                items={[
                  { label: "In Progress", onClick: () => { handleStatusChange(detailTask.id, "info",    "In Progress"); setDetailTask(t => ({ ...t, status: "info",    statusLabel: "In Progress" })); } },
                  { label: "Review",      onClick: () => { handleStatusChange(detailTask.id, "warning", "Review");      setDetailTask(t => ({ ...t, status: "warning", statusLabel: "Review"      })); } },
                  { label: "Done",        onClick: () => { handleStatusChange(detailTask.id, "success", "Done");        setDetailTask(t => ({ ...t, status: "success", statusLabel: "Done"        })); } },
                  { label: "Blocked",     onClick: () => { handleStatusChange(detailTask.id, "error",   "Blocked");     setDetailTask(t => ({ ...t, status: "error",   statusLabel: "Blocked"     })); }, dividerAbove: true },
                ]}
              />
            </div>
          </div>
        )}
      </Modal>

      {/* ── Toast ──────────────────────────────────────────────────────────── */}
      {toastMsg && (
        <div className="toast" role="status" aria-live="polite" aria-atomic="true">
          <Badge variant="success">{toastMsg}</Badge>
        </div>
      )}

    </div>
  );
}