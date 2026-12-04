import React, { useState } from 'react';
import {
  MessageSquareWarning,
  X,
  CheckCircle2,
  Clock,
  AlertCircle,
  Send,
  Plus,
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

  const openCount = complaints.filter((c) => c.status === 'Open').length;
  const reviewCount = complaints.filter((c) => c.status === 'In Review').length;
  const resolvedCount = complaints.filter((c) => c.status === 'Resolved').length;

  return (
    <div className="space-y-6">
      {/* Summary Strip */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="rounded-2xl bg-white dark:bg-[#0B1528] border border-slate-200/90 dark:border-slate-800 p-4">
          <span className="text-xs font-medium text-slate-500 dark:text-slate-400">
            Total Complaints
          </span>
          <p className="mt-2 text-2xl font-bold text-[#0B1B3B] dark:text-white tabular-nums">
            {complaints.length}
          </p>
        </div>
        <div className="rounded-2xl bg-white dark:bg-[#0B1528] border border-slate-200/90 dark:border-slate-800 p-4">
          <span className="text-xs font-medium text-slate-500 dark:text-slate-400">Open</span>
          <p className="mt-2 text-2xl font-bold text-amber-600 dark:text-amber-400 tabular-nums">
            {openCount}
          </p>
        </div>
        <div className="rounded-2xl bg-white dark:bg-[#0B1528] border border-slate-200/90 dark:border-slate-800 p-4">
          <span className="text-xs font-medium text-slate-500 dark:text-slate-400">
            In Review
          </span>
          <p className="mt-2 text-2xl font-bold text-sky-600 dark:text-sky-400 tabular-nums">
            {reviewCount}
          </p>
        </div>
        <div className="rounded-2xl bg-white dark:bg-[#0B1528] border border-slate-200/90 dark:border-slate-800 p-4">
          <span className="text-xs font-medium text-slate-500 dark:text-slate-400">
            Resolved
          </span>
          <p className="mt-2 text-2xl font-bold text-[#0F766E] dark:text-[#2DD4BF] tabular-nums">
            {resolvedCount}
          </p>
        </div>
      </div>

      {/* Filter Pills + List */}
      <div className="rounded-2xl bg-white dark:bg-[#0B1528] border border-slate-200/90 dark:border-slate-800 overflow-hidden">
        <div className="px-5 py-4 border-b border-slate-100 dark:border-slate-800 flex flex-wrap items-center justify-between gap-3">
          <div>
            <h3 className="text-sm font-semibold text-[#0B1B3B] dark:text-white">
              Employee Complaint List
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
              Review, respond, and update resolution status for submitted complaints
            </p>
          </div>
          <div className="inline-flex flex-wrap items-center gap-1 p-1 rounded-xl bg-slate-100/90 dark:bg-[#081020] border border-slate-200/80 dark:border-slate-800">
            {['All', 'Open', 'In Review', 'Resolved'].map((tab) => (
              <button
                key={tab}
                type="button"
                onClick={() => setStatusFilter(tab)}
                className={`px-3 py-1 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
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
              const draft = replyDrafts[item.id] ?? item.adminNote ?? '';
              return (
                <div key={item.id} className="p-5 space-y-3">
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div className="space-y-1">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="text-[11px] font-semibold text-slate-400 tabular-nums">
                          {item.id}
                        </span>
                        <span
                          className={`inline-flex items-center px-2 py-0.5 rounded-full text-[11px] font-semibold border ${
                            PRIORITY_STYLES[item.priority] || PRIORITY_STYLES.Medium
                          }`}
                        >
                          {item.priority} Priority
                        </span>
                        <span className="text-[11px] font-medium px-2 py-0.5 rounded-md bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300">
                          {item.category}
                        </span>
                      </div>
                      <h4 className="text-sm font-bold text-[#0B1B3B] dark:text-white">
                        {item.subject}
                      </h4>
                      <p className="text-xs text-slate-500 dark:text-slate-400">
                        Submitted by{' '}
                        <strong className="text-[#0B1B3B] dark:text-slate-200">
                          {item.employeeName}
                        </strong>{' '}
                        ({item.employeeId} • {item.department}) • {item.createdAt}
                      </p>
                    </div>

                    <div className="flex items-center gap-2">
                      <span
                        className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold border ${
                          STATUS_STYLES[item.status] || STATUS_STYLES.Open
                        }`}
                      >
                        {item.status}
                      </span>
                      <select
                        value={item.status}
                        onChange={(e) =>
                          onUpdateStatus(item.id, e.target.value, draft)
                        }
                        aria-label={`Change status for ${item.subject}`}
                        className="px-2.5 py-1 text-xs font-medium bg-slate-50 dark:bg-[#081020] text-[#0B1B3B] dark:text-white border border-slate-200 dark:border-slate-700 rounded-lg cursor-pointer"
                      >
                        <option value="Open">Open</option>
                        <option value="In Review">In Review</option>
                        <option value="Resolved">Resolved</option>
                      </select>
                    </div>
                  </div>

                  <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed bg-slate-50/70 dark:bg-[#081020] rounded-xl p-3.5 border border-slate-200/70 dark:border-slate-800">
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
                      placeholder="Add HR Admin resolution note..."
                      className="flex-1 px-3 py-1.5 text-xs bg-slate-50 dark:bg-[#081020] text-[#0F172A] dark:text-white placeholder:text-slate-400 border border-slate-200 dark:border-slate-700 rounded-lg focus:outline-none focus:border-[#0D9488]"
                    />
                    <button
                      type="button"
                      onClick={() => onUpdateStatus(item.id, item.status, draft)}
                      className="px-3.5 py-1.5 text-xs font-semibold text-white bg-[#0B1B3B] hover:bg-[#132852] dark:bg-[#0D9488] dark:hover:bg-[#0F766E] rounded-lg transition-colors cursor-pointer"
                    >
                      Save Note
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}

export function EmployeeComplaintsView({
  complaints,
  currentUser,
  onOpenComplaintModal,
}) {
  const myComplaints = complaints.filter(
    (c) =>
      c.submittedByEmail === currentUser?.email ||
      c.employeeId === currentUser?.employeeId ||
      c.employeeName === currentUser?.fullName
  );

  return (
    <div className="space-y-5">
      <div className="rounded-2xl bg-white dark:bg-[#0B1528] border border-slate-200/90 dark:border-slate-800 p-5 flex flex-wrap items-center justify-between gap-4">
        <div>
          <h3 className="text-sm font-semibold text-[#0B1B3B] dark:text-white">
            My Submitted Complaints
          </h3>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
            Track the status and HR Admin notes for complaints you have filed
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
        <div className="rounded-2xl bg-white dark:bg-[#0B1528] border border-slate-200/90 dark:border-slate-800 p-10 text-center space-y-3">
          <AlertCircle className="w-8 h-8 text-slate-400 mx-auto" />
          <p className="text-sm font-medium text-[#0B1B3B] dark:text-white">
            You haven’t submitted any complaints yet.
          </p>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            Click the Complaint button in the top bar or above whenever you need to raise an issue with HR Admin.
          </p>
        </div>
      ) : (
        <div className="space-y-3.5">
          {myComplaints.map((item) => (
            <div
              key={item.id}
              className="rounded-2xl bg-white dark:bg-[#0B1528] border border-slate-200/90 dark:border-slate-800 p-5 space-y-2.5"
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="text-[11px] font-semibold text-slate-400 tabular-nums">
                    {item.id}
                  </span>
                  <span className="text-[11px] font-medium px-2 py-0.5 rounded-md bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300">
                    {item.category}
                  </span>
                  <span
                    className={`inline-flex items-center px-2 py-0.5 rounded-full text-[11px] font-semibold border ${
                      PRIORITY_STYLES[item.priority] || PRIORITY_STYLES.Medium
                    }`}
                  >
                    {item.priority}
                  </span>
                </div>
                <span
                  className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-semibold border ${
                    STATUS_STYLES[item.status] || STATUS_STYLES.Open
                  }`}
                >
                  <Clock className="w-3 h-3" />
                  {item.status}
                </span>
              </div>

              <h4 className="text-sm font-bold text-[#0B1B3B] dark:text-white">
                {item.subject}
              </h4>
              <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                {item.description}
              </p>

              {item.adminNote && (
                <div className="rounded-xl bg-[#F0FDFA] dark:bg-[#0D9488]/15 border border-[#CCFBF1] dark:border-[#0D9488]/30 px-3.5 py-2.5 text-xs text-[#0F766E] dark:text-[#2DD4BF]">
                  <strong>HR Admin Note:</strong> {item.adminNote}
                </div>
              )}

              <p className="text-[11px] text-slate-400">Submitted {item.createdAt}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
