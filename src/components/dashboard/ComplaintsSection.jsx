import React, { useState } from 'react';
import {
  MessageSquareWarning,
  X,
  CheckCircle2,
  AlertCircle,
  Send,
  Plus,
  ChevronDown,
  ChevronRight,
} from 'lucide-react';

const COMPLAINT_CATEGORIES = [
  'Workload & Burnout',
  'Workplace Environment',
  'Manager / Team Issue',
  'Compensation & Benefits',
  'Training & Career Growth',
  'IT & Tools Support',
  'Policy / HR Query',
  'Other',
];

const PRIORITY_STYLES = {
  High: 'bg-[#0B1B3B] text-white border-[#0B1B3B] dark:bg-rose-500/20 dark:text-rose-300 dark:border-rose-500/40',
  Medium:
    'bg-slate-100 text-[#0B1B3B] border-slate-300 dark:bg-slate-800 dark:text-slate-200 dark:border-slate-600',
  Low: 'bg-[#F0FDFA] text-[#0F766E] border-[#CCFBF1] dark:bg-[#0D9488]/15 dark:text-[#2DD4BF] dark:border-[#0D9488]/30',
};

const STATUS_STYLES = {
  Open: 'bg-amber-50 text-amber-800 border-amber-200 dark:bg-amber-500/15 dark:text-amber-300 dark:border-amber-500/30',
  'In Review':
    'bg-sky-50 text-sky-800 border-sky-200 dark:bg-sky-500/15 dark:text-sky-300 dark:border-sky-500/30',
  Approved:
    'bg-emerald-50 text-emerald-800 border-emerald-200 dark:bg-emerald-500/15 dark:text-emerald-300 dark:border-emerald-500/30',
  Resolved:
    'bg-[#F0FDFA] text-[#0F766E] border-[#99F6E4] dark:bg-[#0D9488]/20 dark:text-[#2DD4BF] dark:border-[#0D9488]/40',
};

export function ComplaintModal({ open, onClose, currentUser, onSubmitComplaint }) {
  const [category, setCategory] = useState(COMPLAINT_CATEGORIES[0]);
  const [priority, setPriority] = useState('Medium');
  const [subject, setSubject] = useState('');
  const [description, setDescription] = useState('');
  const [anonymous, setAnonymous] = useState(false);
  const [submittedId, setSubmittedId] = useState(null);

  if (!open) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!subject.trim() || !description.trim()) return;

    const created = onSubmitComplaint({
      category,
      priority,
      subject: subject.trim(),
      description: description.trim(),
      anonymous,
      employeeName: anonymous ? 'Anonymous Employee' : currentUser?.fullName || 'Rohan Kulkarni',
      employeeId: anonymous ? 'Hidden' : currentUser?.employeeId || 'EMP-1088',
      department: currentUser?.department || 'IT',
      jobTitle: currentUser?.jobTitle || 'Senior Cloud Engineer',
    });

    setSubmittedId(created?.id || 'CMP-NEW');
    setSubject('');
    setDescription('');
    setPriority('Medium');
    setAnonymous(false);
  };

  const handleClose = () => {
    setSubmittedId(null);
    onClose();
  };

  const inputClass =
    'w-full px-3.5 py-2.5 text-sm bg-slate-50/70 dark:bg-[#081020] text-[#0F172A] dark:text-white placeholder:text-slate-400 border border-slate-200 dark:border-slate-700 rounded-xl focus:outline-none focus:bg-white dark:focus:bg-[#0D1A30] focus:ring-2 focus:ring-[#0D9488]/25 focus:border-[#0D9488]';

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-[#0B1B3B]/55 dark:bg-black/75 backdrop-blur-xs overflow-y-auto"
      role="dialog"
      aria-modal="true"
      aria-label="Submit Employee Complaint"
      onClick={handleClose}
    >
      <div
        className="w-full max-w-lg rounded-2xl bg-white dark:bg-[#0B1528] border border-slate-200 dark:border-slate-700 shadow-2xl overflow-hidden animate-fade-up my-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="px-6 py-4 border-b border-slate-100 dark:border-slate-800 flex items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-[#F0FDFA] dark:bg-[#0D9488]/15 border border-[#CCFBF1] dark:border-[#0D9488]/30 flex items-center justify-center text-[#0D9488] dark:text-[#2DD4BF]">
              <MessageSquareWarning className="w-4 h-4" />
            </div>
            <div>
              <h3 className="text-base font-bold text-[#0B1B3B] dark:text-white">
                Submit a Complaint
              </h3>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Sent directly to HR Admin for review
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={handleClose}
            className="p-1.5 rounded-lg text-slate-400 hover:text-[#0B1B3B] dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer"
            aria-label="Close complaint dialog"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {submittedId ? (
          <div className="p-7 text-center space-y-4">
            <div className="w-12 h-12 rounded-full bg-[#F0FDFA] dark:bg-[#0D9488]/15 border border-[#99F6E4] dark:border-[#0D9488]/30 flex items-center justify-center mx-auto text-[#0D9488] dark:text-[#2DD4BF]">
              <CheckCircle2 className="w-6 h-6" />
            </div>
            <div className="space-y-1">
              <h4 className="text-lg font-bold text-[#0B1B3B] dark:text-white">
                Complaint Submitted
              </h4>
              <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300">
                Reference <strong className="text-[#0B1B3B] dark:text-white">{submittedId}</strong>{' '}
                has been added to the HR Admin complaint list.
              </p>
            </div>
            <button
              type="button"
              onClick={handleClose}
              className="w-full py-2.5 text-sm font-semibold text-white bg-[#0B1B3B] hover:bg-[#132852] dark:bg-[#0D9488] dark:hover:bg-[#0F766E] rounded-xl transition-colors cursor-pointer"
            >
              Done
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="p-6 space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              <div>
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
                  Category
                </label>
                <select
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                  className={inputClass}
                >
                  {COMPLAINT_CATEGORIES.map((cat) => (
                    <option key={cat} value={cat}>
                      {cat}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
                  Priority
                </label>
                <select
                  value={priority}
                  onChange={(e) => setPriority(e.target.value)}
                  className={inputClass}
                >
                  <option value="Low">Low</option>
                  <option value="Medium">Medium</option>
                  <option value="High">High</option>
                </select>
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
                Subject *
              </label>
              <input
                type="text"
                required
                value={subject}
                onChange={(e) => setSubject(e.target.value)}
                placeholder="Brief summary of your issue"
                className={inputClass}
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
                Details *
              </label>
              <textarea
                required
                rows={4}
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="Describe what happened and how HR can help..."
                className={`${inputClass} resize-none`}
              />
            </div>

            <label className="flex items-center gap-2.5 text-xs text-slate-600 dark:text-slate-300 cursor-pointer select-none">
              <input
                type="checkbox"
                checked={anonymous}
                onChange={(e) => setAnonymous(e.target.checked)}
                className="rounded border-slate-300 text-[#0D9488] focus:ring-[#0D9488]"
              />
              <span>
                Submit anonymously (otherwise sent as{' '}
                <strong className="text-[#0B1B3B] dark:text-white">
                  {currentUser?.fullName || 'Rohan Kulkarni'}
                </strong>
                )
              </span>
            </label>

            <div className="pt-2 flex items-center justify-end gap-2.5">
              <button
                type="button"
                onClick={handleClose}
                className="px-4 py-2.5 text-xs font-semibold text-slate-600 dark:text-slate-300 bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 rounded-xl transition-colors cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="inline-flex items-center gap-2 px-5 py-2.5 text-xs font-semibold text-white bg-[#0B1B3B] hover:bg-[#132852] dark:bg-[#0D9488] dark:hover:bg-[#0F766E] rounded-xl transition-colors cursor-pointer"
              >
                <Send className="w-3.5 h-3.5" />
                Submit Complaint
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}

export function AdminComplaintsView({
  complaints,
  searchQuery = '',
  onUpdateStatus,
}) {
  const [statusFilter, setStatusFilter] = useState('All');
  const [expandedId, setExpandedId] = useState(null);
  const [replyDrafts, setReplyDrafts] = useState({});

  const q = searchQuery.trim().toLowerCase();
  const filtered = complaints.filter((c) => {
    const matchesStatus = statusFilter === 'All' || c.status === statusFilter;
    const matchesQuery =
      !q ||
      c.subject.toLowerCase().includes(q) ||
      c.description.toLowerCase().includes(q) ||
      c.employeeName.toLowerCase().includes(q) ||
      c.department.toLowerCase().includes(q) ||
      c.category.toLowerCase().includes(q) ||
      c.id.toLowerCase().includes(q);
    return matchesStatus && matchesQuery;
  });

  return (
    <div className="rounded-2xl bg-white dark:bg-[#0B1528] border border-slate-200/90 dark:border-slate-800 overflow-hidden">
      <div className="px-5 py-4 border-b border-slate-100 dark:border-slate-800 flex flex-wrap items-center justify-between gap-3">
        <div>
          <h3 className="text-sm font-semibold text-[#0B1B3B] dark:text-white">
            Employee Complaint List ({filtered.length})
          </h3>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
            Click a complaint to view full details and update its state
          </p>
        </div>

        <div className="inline-flex flex-wrap items-center gap-1 p-1 rounded-xl bg-slate-100/90 dark:bg-[#081020] border border-slate-200/80 dark:border-slate-800">
          {['All', 'Open', 'In Review', 'Approved', 'Resolved'].map((tab) => (
            <button
              key={tab}
              type="button"
              onClick={() => setStatusFilter(tab)}
              className={`px-3 py-1 rounded-lg text-[13px] font-semibold transition-colors cursor-pointer ${
                statusFilter === tab
                  ? 'bg-[#0B1B3B] text-white dark:bg-[#0D9488]'
                  : 'text-slate-600 dark:text-slate-400 hover:text-[#0B1B3B] dark:hover:text-white'
              }`}
            >
              {tab}
            </button>
          ))}
        </div>
      </div>

      {filtered.length === 0 ? (
        <div className="p-10 text-center text-sm text-slate-500 dark:text-slate-400">
          No complaints match the current filter.
        </div>
      ) : (
        <div className="divide-y divide-slate-100 dark:divide-slate-800">
          {filtered.map((item) => {
            const isExpanded = expandedId === item.id;
            const draft = replyDrafts[item.id] ?? item.adminNote ?? '';
            return (
              <div key={item.id}>
                {/* Simple Summary Row */}
                <button
                  type="button"
                  onClick={() => setExpandedId(isExpanded ? null : item.id)}
                  aria-expanded={isExpanded}
                  className="w-full px-5 py-4 flex items-center justify-between gap-4 text-left hover:bg-slate-50/70 dark:hover:bg-slate-800/40 transition-colors cursor-pointer"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    {isExpanded ? (
                      <ChevronDown className="w-4 h-4 text-[#0D9488] dark:text-[#2DD4BF] shrink-0" />
                    ) : (
                      <ChevronRight className="w-4 h-4 text-slate-400 shrink-0" />
                    )}
                    <div className="min-w-0">
                      <p className="text-[15px] font-semibold text-[#0B1B3B] dark:text-white truncate">
                        {item.subject}
                      </p>
                      <p className="text-[13px] text-slate-500 dark:text-slate-400 truncate mt-0.5">
                        {item.employeeName} ({item.department}) • {item.createdAt}
                      </p>
                    </div>
                  </div>

                  <span
                    className={`shrink-0 inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold border ${
                      STATUS_STYLES[item.status] || STATUS_STYLES.Open
                    }`}
                  >
                    {item.status}
                  </span>
                </button>

                {/* Expanded Full Details (Only shown when clicked) */}
                {isExpanded && (
                  <div className="px-5 pb-5 pt-1 pl-12 space-y-3.5 bg-slate-50/40 dark:bg-[#081020]/60 border-t border-slate-100 dark:border-slate-800/70">
                    <div className="flex flex-wrap items-center justify-between gap-2 pt-2">
                      <div className="flex flex-wrap items-center gap-2 text-xs">
                        <span className="font-semibold text-slate-400 tabular-nums">
                          {item.id}
                        </span>
                        <span className="px-2 py-0.5 rounded-md bg-white dark:bg-[#0B1528] border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 font-medium">
                          {item.category}
                        </span>
                        <span
                          className={`inline-flex items-center px-2 py-0.5 rounded-full text-[11px] font-semibold border ${
                            PRIORITY_STYLES[item.priority] || PRIORITY_STYLES.Medium
                          }`}
                        >
                          {item.priority} Priority
                        </span>
                        <span className="text-slate-500 dark:text-slate-400">
                          ID: {item.employeeId}
                        </span>
                      </div>

                      <div className="flex items-center gap-2">
                        <span className="text-xs text-slate-500 dark:text-slate-400">State:</span>
                        <select
                          value={item.status}
                          onChange={(e) =>
                            onUpdateStatus(item.id, e.target.value, draft)
                          }
                          aria-label={`Change state for ${item.subject}`}
                          className="px-2.5 py-1 text-xs font-semibold bg-white dark:bg-[#0B1528] text-[#0B1B3B] dark:text-white border border-slate-200 dark:border-slate-700 rounded-lg cursor-pointer"
                        >
                          <option value="Open">Open</option>
                          <option value="In Review">In Review</option>
                          <option value="Approved">Approved</option>
                          <option value="Resolved">Resolved</option>
                        </select>
                        {item.status !== 'Approved' && (
                          <button
                            type="button"
                            onClick={() => onUpdateStatus(item.id, 'Approved', draft)}
                            className="inline-flex items-center gap-1 px-3 py-1 rounded-lg text-xs font-semibold text-white bg-[#0D9488] hover:bg-[#0F766E] transition-colors cursor-pointer"
                          >
                            <CheckCircle2 className="w-3.5 h-3.5" />
                            Approve
                          </button>
                        )}
                      </div>
                    </div>

                    <p className="text-xs sm:text-sm text-slate-700 dark:text-slate-200 leading-relaxed bg-white dark:bg-[#0B1528] rounded-xl p-4 border border-slate-200/80 dark:border-slate-800">
                      {item.description}
                    </p>

                    <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2">
                      <input
                        type="text"
                        value={draft}
                        onChange={(e) =>
                          setReplyDrafts((prev) => ({
                            ...prev,
                            [item.id]: e.target.value,
                          }))
                        }
                        placeholder="Add HR Admin note..."
                        className="flex-1 px-3 py-2 text-xs bg-white dark:bg-[#0B1528] text-[#0F172A] dark:text-white placeholder:text-slate-400 border border-slate-200 dark:border-slate-700 rounded-lg focus:outline-none focus:border-[#0D9488]"
                      />
                      <button
                        type="button"
                        onClick={() => onUpdateStatus(item.id, item.status, draft)}
                        className="px-4 py-2 text-xs font-semibold text-white bg-[#0B1B3B] hover:bg-[#132852] dark:bg-[#0D9488] dark:hover:bg-[#0F766E] rounded-lg transition-colors cursor-pointer"
                      >
                        Save Note
                      </button>
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}

export function EmployeeComplaintsView({
  complaints,
  currentUser,
  onOpenComplaintModal,
}) {
  const [expandedId, setExpandedId] = useState(null);

  const myComplaints = complaints.filter(
    (c) =>
      c.submittedByEmail === currentUser?.email ||
      c.employeeId === currentUser?.employeeId ||
      c.employeeName === currentUser?.fullName
  );

  return (
    <div className="space-y-4">
      <div className="rounded-2xl bg-white dark:bg-[#0B1528] border border-slate-200/90 dark:border-slate-800 overflow-hidden">
        <div className="px-5 py-4 border-b border-slate-100 dark:border-slate-800 flex flex-wrap items-center justify-between gap-3">
          <div>
            <h3 className="text-sm font-semibold text-[#0B1B3B] dark:text-white">
              My Complaints ({myComplaints.length})
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
              Click any complaint to view full details and its current state
            </p>
          </div>
          <button
            type="button"
            onClick={onOpenComplaintModal}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-semibold text-white bg-[#0B1B3B] hover:bg-[#132852] dark:bg-[#0D9488] dark:hover:bg-[#0F766E] transition-colors cursor-pointer"
          >
            <Plus className="w-3.5 h-3.5" />
            New Complaint
          </button>
        </div>

        {myComplaints.length === 0 ? (
          <div className="p-10 text-center space-y-2.5">
            <AlertCircle className="w-7 h-7 text-slate-400 mx-auto" />
            <p className="text-sm font-medium text-[#0B1B3B] dark:text-white">
              No complaints submitted yet.
            </p>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Use the Complaint button in the top bar or New Complaint above to send one to HR Admin.
            </p>
          </div>
        ) : (
          <div className="divide-y divide-slate-100 dark:divide-slate-800">
            {myComplaints.map((item) => {
              const isExpanded = expandedId === item.id;
              return (
                <div key={item.id}>
                  <button
                    type="button"
                    onClick={() => setExpandedId(isExpanded ? null : item.id)}
                    aria-expanded={isExpanded}
                    className="w-full px-5 py-4 flex items-center justify-between gap-4 text-left hover:bg-slate-50/70 dark:hover:bg-slate-800/40 transition-colors cursor-pointer"
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      {isExpanded ? (
                        <ChevronDown className="w-4 h-4 text-[#0D9488] dark:text-[#2DD4BF] shrink-0" />
                      ) : (
                        <ChevronRight className="w-4 h-4 text-slate-400 shrink-0" />
                      )}
                      <div className="min-w-0">
                        <p className="text-[15px] font-semibold text-[#0B1B3B] dark:text-white truncate">
                          {item.subject}
                        </p>
                        <p className="text-[13px] text-slate-500 dark:text-slate-400 truncate mt-0.5">
                          {item.category} • {item.createdAt}
                        </p>
                      </div>
                    </div>

                    <span
                      className={`shrink-0 inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold border ${
                        STATUS_STYLES[item.status] || STATUS_STYLES.Open
                      }`}
                    >
                      {item.status}
                    </span>
                  </button>

                  {isExpanded && (
                    <div className="px-5 pb-5 pt-2 pl-12 space-y-3 bg-slate-50/40 dark:bg-[#081020]/60 border-t border-slate-100 dark:border-slate-800/70">
                      <div className="flex flex-wrap items-center gap-2 text-xs">
                        <span className="font-semibold text-slate-400 tabular-nums">
                          {item.id}
                        </span>
                        <span
                          className={`inline-flex items-center px-2 py-0.5 rounded-full text-[11px] font-semibold border ${
                            PRIORITY_STYLES[item.priority] || PRIORITY_STYLES.Medium
                          }`}
                        >
                          {item.priority} Priority
                        </span>
                      </div>
                      <p className="text-xs sm:text-sm text-slate-700 dark:text-slate-200 leading-relaxed bg-white dark:bg-[#0B1528] rounded-xl p-4 border border-slate-200/80 dark:border-slate-800">
                        {item.description}
                      </p>
                      {item.adminNote && (
                        <div className="rounded-xl bg-[#F0FDFA] dark:bg-[#0D9488]/15 border border-[#CCFBF1] dark:border-[#0D9488]/30 px-3.5 py-2.5 text-xs text-[#0F766E] dark:text-[#2DD4BF]">
                          <strong>HR Admin Note:</strong> {item.adminNote}
                        </div>
                      )}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
