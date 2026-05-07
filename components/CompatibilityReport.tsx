'use client';

import { CompatibilityReport as ReportType } from '@/lib/types';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';

interface CompatibilityReportProps {
  report: ReportType;
  personaName: string;
}

function ScoreRing({ score }: { score: number }) {
  const color =
    score >= 75 ? 'text-emerald-500' : score >= 50 ? 'text-amber-500' : 'text-rose-400';
  const label =
    score >= 75 ? 'Strong chemistry' : score >= 50 ? 'Good potential' : 'Some friction';

  return (
    <div className="flex flex-col items-center gap-2">
      <div className={`text-7xl font-bold tabular-nums ${color}`}>{score}</div>
      <div className="text-sm font-medium text-gray-500">{label}</div>
    </div>
  );
}

function DimensionCard({ title, body }: { title: string; body: string }) {
  return (
    <Card className="border border-gray-100 shadow-sm">
      <CardHeader className="pb-2 pt-4">
        <CardTitle className="text-sm font-medium text-gray-500">{title}</CardTitle>
      </CardHeader>
      <CardContent className="pb-4">
        <p className="text-sm text-gray-800 leading-relaxed">{body}</p>
      </CardContent>
    </Card>
  );
}

export function CompatibilityReport({ report, personaName }: CompatibilityReportProps) {
  return (
    <div className="space-y-8">
      {/* Score */}
      <div className="flex flex-col items-center gap-1 py-6">
        <p className="mb-4 text-sm font-medium uppercase tracking-wide text-gray-400">
          Compatibility Score with {personaName}
        </p>
        <ScoreRing score={report.overallScore} />
        <p className="mt-4 max-w-md text-center text-xs text-gray-400">
          Based on communication flow, humor alignment, and conversational depth from your simulation.
        </p>
      </div>

      {/* Dimension cards */}
      <div className="grid gap-4 sm:grid-cols-3">
        <DimensionCard title="Communication Style" body={report.communicationStyleMatch} />
        <DimensionCard title="Humor Compatibility" body={report.humorCompatibility} />
        <DimensionCard title="Depth Potential" body={report.depthPotential} />
      </div>

      {/* Friction points */}
      {report.frictionPoints.length > 0 && (
        <div>
          <h3 className="mb-3 text-sm font-medium text-gray-500">Possible friction points</h3>
          <div className="flex flex-wrap gap-2">
            {report.frictionPoints.map((point, i) => (
              <Badge key={i} variant="outline" className="border-amber-200 bg-amber-50 text-amber-800">
                {point}
              </Badge>
            ))}
          </div>
        </div>
      )}

      {/* Suggested opener */}
      <Card className="border border-rose-100 bg-rose-50 shadow-none">
        <CardHeader className="pb-2">
          <CardTitle className="text-sm font-medium text-rose-700">
            Suggested opening message to send {personaName}
          </CardTitle>
        </CardHeader>
        <CardContent className="pb-4">
          <p className="text-sm text-rose-800 italic leading-relaxed">
            &ldquo;{report.suggestedOpener}&rdquo;
          </p>
        </CardContent>
      </Card>

      <p className="text-center text-xs text-gray-400">
        This report is an approximation based on simulated conversation patterns — not a guarantee of real-world chemistry.
      </p>
    </div>
  );
}
