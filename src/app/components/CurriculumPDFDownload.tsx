/**
 * CurriculumPDFDownload Component
 * Shows PDF contents preview. Download requires backend connection.
 */

import { FileText, Check } from 'lucide-react';
import { WeekPlan } from '../utils/mockData';

interface CurriculumPDFDownloadProps {
  week: WeekPlan;
}

export function CurriculumPDFDownload({ week }: CurriculumPDFDownloadProps) {
  const getWeekDates = () => {
    const startDate = new Date(2026, 2, 3 + (week.weekNumber - 1) * 7);
    const endDate = new Date(startDate);
    endDate.setDate(startDate.getDate() + 4);
    const formatDate = (date: Date) =>
      date.toLocaleDateString('en-US', { month: 'long', day: 'numeric' });
    return `${formatDate(startDate)}–${endDate.getDate()}, 2026`;
  };

  const generatedDate = new Date().toLocaleDateString('en-US', {
    month: 'long',
    day: 'numeric',
    year: 'numeric',
  });

  return (
    <div className="bg-white rounded-2xl shadow-sm border border-border overflow-hidden">
      {/* Header */}
      <div className="bg-gradient-to-r from-blue-50 to-indigo-50 p-6 border-b border-blue-100">
        <div className="flex items-start justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 bg-blue-600 text-white rounded-xl flex items-center justify-center">
              <FileText className="w-6 h-6" />
            </div>
            <div>
              <h3 className="font-semibold text-foreground text-lg">Weekly Curriculum PDF</h3>
              <p className="text-sm text-muted-foreground">
                Professional, print-ready curriculum plan
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="p-6">
        {/* PDF Info */}
        <div className="bg-muted/30 rounded-xl p-5 mb-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <p className="text-xs text-muted-foreground mb-1">Theme</p>
              <p className="font-medium text-foreground">{week.theme}</p>
            </div>
            <div>
              <p className="text-xs text-muted-foreground mb-1">Week</p>
              <p className="font-medium text-foreground">Week {week.weekNumber} • {getWeekDates()}</p>
            </div>
            <div>
              <p className="text-xs text-muted-foreground mb-1">Version</p>
              <p className="font-medium text-foreground">1.0</p>
            </div>
            <div>
              <p className="text-xs text-muted-foreground mb-1">Last Updated</p>
              <p className="font-medium text-foreground">{generatedDate}</p>
            </div>
          </div>
        </div>

        {/* PDF Structure Preview */}
        <div className="mb-6">
          <h4 className="font-medium text-foreground mb-3">PDF Contents (7 Pages)</h4>
          <div className="space-y-2">
            {[
              { page: '1', title: 'Cover Page', desc: 'Theme name, dates, branding' },
              { page: '2', title: 'Weekly Theme Overview', desc: 'Focus statement, development domains, learning goals' },
              { page: '3-4', title: 'Daily Activities (Mon-Fri)', desc: 'Activity descriptions with age-level adaptations' },
              { page: '5', title: 'Circle Time Overview', desc: 'Letter, color, shape, yoga poses, music activities' },
              { page: '6', title: 'Materials Checklist', desc: 'Complete supply list with checkboxes' },
              { page: '7', title: 'Parent Newsletter Summary', desc: 'Weekly highlights and home activity suggestions' },
              { page: '8', title: 'Documentation Checklist', desc: 'Observation and photo documentation guide' },
            ].map(({ page, title, desc }) => (
              <div key={page} className="flex items-start gap-3 p-3 rounded-lg bg-muted/20">
                <div className="w-6 h-6 bg-primary/10 text-primary rounded-md flex items-center justify-center text-xs font-bold flex-shrink-0">
                  {page}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-foreground">{title}</p>
                  <p className="text-xs text-muted-foreground">{desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Coming Soon Notice */}
        <div className="flex items-center gap-3 p-4 bg-muted/30 border border-border rounded-xl text-sm text-muted-foreground">
          <FileText className="w-5 h-5 flex-shrink-0" />
          <span>PDF download will be available when the backend is connected.</span>
        </div>

        {/* Features List */}
        <div className="mt-6 pt-6 border-t border-border">
          <h4 className="font-medium text-foreground mb-3 text-sm">PDF Features</h4>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-sm">
            {[
              'Professional A4 format',
              'Print-optimized layout',
              'Age adaptations included',
              'Licensing-ready documentation',
              'Parent communication tools',
              'Complete materials checklist',
            ].map(f => (
              <div key={f} className="flex items-center gap-2 text-muted-foreground">
                <Check className="w-4 h-4 text-green-600" />
                <span>{f}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
