import { useState } from "react";
import { FileText } from "lucide-react";
import { WeekPlan } from "../../utils/mockData";
import { CurriculumPDFDownload } from "../CurriculumPDFDownload";

interface MaterialsTabProps {
  week: WeekPlan;
  planId?: string;
}

export function MaterialsTab({ week }: MaterialsTabProps) {
  const [checkedItems, setCheckedItems] = useState<Set<string>>(new Set());

  // Printable materials
  const printableMaterials: { name: string; subtitle: string }[] = [
    {
      name: `Letter flashcard: ${week.circleTime.letter}`,
      subtitle: week.circleTime.letterWord
        ? `${week.circleTime.letter.toUpperCase()} is for ${week.circleTime.letterWord}`
        : "Full-page printable",
    },
    {
      name: `Color samples: ${week.circleTime.color}`,
      subtitle: "Full-page printable",
    },
    {
      name: `Shape blocks: ${week.circleTime.shape}`,
      subtitle: "Full-page printable",
    },
    {
      name: `Counting objects (1-${week.circleTime.countingTo})`,
      subtitle: week.circleTime.countingObject
        ? `${week.circleTime.countingTo} ${week.circleTime.countingObject}`
        : "Full-page printable",
    },
  ];

  // Non-printable circle time items (no backend generator)
  const otherCircleTimeMaterials = [
    "Weather chart or window",
    "Music player or instrument",
    "Circle time mat or carpet",
  ];

  const themeMaterials = Array.from(
    new Set(week.activities.flatMap((activity) => activity.materials))
  );

  const toggleItem = (item: string) => {
    const newChecked = new Set(checkedItems);
    if (newChecked.has(item)) {
      newChecked.delete(item);
    } else {
      newChecked.add(item);
    }
    setCheckedItems(newChecked);
  };

  return (
    <div className="space-y-6">
      {/* Curriculum PDF Download Section */}
      <CurriculumPDFDownload week={week} />

      {/* Divider */}
      <div className="relative">
        <div className="absolute inset-0 flex items-center">
          <div className="w-full border-t border-border"></div>
        </div>
        <div className="relative flex justify-center text-sm">
          <span className="px-4 bg-background text-muted-foreground">Individual Materials</span>
        </div>
      </div>

      {/* Materials Grid */}
      <div className="grid gap-6 lg:grid-cols-2">
        {/* Circle Time Materials */}
        <div className="bg-white rounded-2xl shadow-sm border border-border p-6">
          <h2 className="text-lg font-medium text-foreground mb-4">Circle Time Materials</h2>
          <div className="space-y-2">
            {/* Printable materials */}
            {printableMaterials.map((mat) => (
              <div key={mat.name} className="border border-border/50 rounded-xl overflow-hidden">
                <label className="flex items-center gap-3 p-3 hover:bg-muted/10 cursor-pointer transition-colors">
                  <input
                    type="checkbox"
                    checked={checkedItems.has(mat.name)}
                    onChange={() => toggleItem(mat.name)}
                    className="w-5 h-5 rounded border-2 border-border text-primary focus:ring-2 focus:ring-primary/20"
                  />
                  <div className="flex-1 min-w-0">
                    <span className="text-sm text-foreground">{mat.name}</span>
                    <p className="text-xs text-muted-foreground mt-0.5">{mat.subtitle}</p>
                  </div>
                  <span className="text-xs text-muted-foreground flex items-center gap-1">
                    <FileText className="w-3.5 h-3.5" />
                    Coming soon
                  </span>
                </label>
              </div>
            ))}

            {/* Non-printable items (just checkboxes) */}
            {otherCircleTimeMaterials.map((material) => (
              <div key={material} className="border border-border/50 rounded-xl overflow-hidden">
                <label className="flex items-center gap-3 p-3 hover:bg-muted/10 cursor-pointer transition-colors">
                  <input
                    type="checkbox"
                    checked={checkedItems.has(material)}
                    onChange={() => toggleItem(material)}
                    className="w-5 h-5 rounded border-2 border-border text-primary focus:ring-2 focus:ring-primary/20"
                  />
                  <span className="text-sm text-foreground">{material}</span>
                </label>
              </div>
            ))}
          </div>
        </div>

        {/* Theme Activity Materials */}
        <div className="bg-white rounded-2xl shadow-sm border border-border p-6">
          <h2 className="text-lg font-medium text-foreground mb-4">Theme Activity Materials</h2>
          <div className="space-y-2">
            {themeMaterials.map((material) => (
              <div key={material} className="border border-border/50 rounded-xl overflow-hidden">
                <label className="flex items-center gap-3 p-3 hover:bg-muted/10 cursor-pointer transition-colors">
                  <input
                    type="checkbox"
                    checked={checkedItems.has(material)}
                    onChange={() => toggleItem(material)}
                    className="w-5 h-5 rounded border-2 border-border text-primary focus:ring-2 focus:ring-primary/20"
                  />
                  <span className="text-sm text-foreground">{material}</span>
                </label>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Summary */}
      <div className="rounded-2xl p-4 theme-transition" style={{ backgroundColor: 'var(--theme-background)' }}>
        <p className="text-sm text-center text-foreground">
          <span className="font-medium">
            {checkedItems.size} of {printableMaterials.length + otherCircleTimeMaterials.length + themeMaterials.length} items checked
          </span>
        </p>
      </div>
    </div>
  );
}