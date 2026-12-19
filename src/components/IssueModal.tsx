import { FormEvent, useState } from 'react';
import { X, CheckCircle2 } from 'lucide-react';

interface IssueModalProps {
  open: boolean;
  onClose: () => void;
  onSubmitIssue: (issue: { email: string; category: string; description: string }) => void;
}

export function IssueModal({ open, onClose, onSubmitIssue }: IssueModalProps) {
  const [email, setEmail] = useState('');
  const [category, setCategory] = useState('Classification accuracy');
  const [description, setDescription] = useState('');
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState(false);

  if (!open) return null;

  const handleClose = () => {
    setError('');
    setSubmitted(false);
    onClose();
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!email.trim() || !email.includes('@')) {
      setError('Please enter a valid email address.');
      return;
    }
    if (description.trim().length < 10) {
      setError('Please provide at least 10 characters describing the issue.');
      return;
    }
    setError('');
    onSubmitIssue({
      email: email.trim(),
      category,
      description: description.trim(),
    });
    setSubmitted(true);
    setEmail('');
    setDescription('');
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/40 backdrop-blur-[1px] p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="issue-modal-title"
    >
      <div className="bg-white border border-slate-200 rounded-lg w-full max-w-md shadow-xl overflow-hidden">
        <div className="flex items-center justify-between px-6 py-4 border-b border-slate-200">
          <h2 id="issue-modal-title" className="font-display text-lg font-semibold text-slate-900">
            Report an Issue
          </h2>
          <button
            type="button"
            onClick={handleClose}
            aria-label="Close issue report modal"
            className="p-1 text-slate-500 hover:text-slate-900 rounded cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {submitted ? (
          <div className="p-6 text-center">
            <CheckCircle2 className="w-10 h-10 text-forest-700 mx-auto" aria-hidden="true" />
            <h3 className="mt-3 font-display text-base font-semibold text-slate-900">
              Report saved
            </h3>
            <p className="mt-1.5 text-sm text-slate-600">
              Thank you for flagging this issue. Your feedback helps improve botanical diagnostic
              quality.
            </p>
            <button
              type="button"
              onClick={handleClose}
              className="mt-5 px-5 py-2 text-sm font-medium text-white bg-forest-900 rounded-md hover:bg-forest-800 transition-colors cursor-pointer"
            >
              Done
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="p-6 space-y-4">
            <div>
              <label htmlFor="issue-email" className="block text-sm font-medium text-slate-700 mb-1">
                Email address
              </label>
              <input
                id="issue-email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="grower@example.com"
                className="w-full px-3 py-2 text-sm border border-slate-300 rounded-md focus:outline-none focus:ring-2 focus:ring-forest-700 focus:border-forest-700"
              />
            </div>

            <div>
              <label
                htmlFor="issue-category"
                className="block text-sm font-medium text-slate-700 mb-1"
              >
                Category
              </label>
              <select
                id="issue-category"
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="w-full px-3 py-2 text-sm border border-slate-300 rounded-md bg-white focus:outline-none focus:ring-2 focus:ring-forest-700 focus:border-forest-700"
              >
                <option value="Classification accuracy">Classification accuracy</option>
                <option value="Leaf image upload">Leaf image upload</option>
                <option value="Comparison tool">Comparison tool</option>
                <option value="Treatment guide">Treatment guide</option>
                <option value="Other">Other</option>
              </select>
            </div>

            <div>
              <label
                htmlFor="issue-description"
                className="block text-sm font-medium text-slate-700 mb-1"
              >
                Description
              </label>
              <textarea
                id="issue-description"
                rows={4}
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="Describe what happened with your scan or specimen..."
                className="w-full px-3 py-2 text-sm border border-slate-300 rounded-md focus:outline-none focus:ring-2 focus:ring-forest-700 focus:border-forest-700 resize-none"
              />
            </div>

            {error && (
              <p className="text-sm text-red-700 bg-red-50 border border-red-200 rounded-md px-3 py-2">
                {error}
              </p>
            )}

            <div className="flex items-center justify-end gap-3 pt-2">
              <button
                type="button"
                onClick={handleClose}
                className="px-4 py-2 text-sm font-medium text-slate-700 border border-slate-300 rounded-md hover:bg-slate-50 transition-colors cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-4 py-2 text-sm font-medium text-white bg-forest-900 rounded-md hover:bg-forest-800 transition-colors cursor-pointer"
              >
                Submit Report
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
