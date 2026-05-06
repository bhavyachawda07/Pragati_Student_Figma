import React from 'react';
import { Camera, Download, Trash2, Upload, FileText, Award } from 'lucide-react';
import { AvatarChip, Button, ProgressBar, SkillTag } from '../components/ui';

const profileData = {
  name: 'Alex Kumar',
  college: 'Indian Institute of Technology, Mumbai',
  department: 'Computer Science & Engineering',
  drive: 'TechCorp Recruitment Drive 2026',
  xp: 1250,
  skills: ['React', 'TypeScript', 'Node.js', 'MongoDB', 'Express', 'PostgreSQL'],
  completeness: 85,
};

const documents = [
  { id: 1, name: 'Resume_AlexKumar.pdf', type: 'PDF', size: '245 KB', uploadedAt: '2026-04-15' },
  { id: 2, name: 'Portfolio.pdf', type: 'PDF', size: '1.2 MB', uploadedAt: '2026-04-10' },
];

export function Profile() {
  const [isEditing, setIsEditing] = React.useState(false);

  return (
    <div className="space-y-6">
      {/* Profile Header */}
      <section className="bg-white rounded-[var(--radius-lg)] p-6 md:p-8 shadow-[var(--shadow-card)]">
        <div className="flex flex-col md:flex-row items-start md:items-center gap-6">
          <div className="relative group">
            <AvatarChip name={profileData.name} size="xl" showRing />
            <button className="absolute inset-0 bg-black/50 rounded-full opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
              <Camera className="w-6 h-6 text-white" />
            </button>
          </div>

          <div className="flex-1">
            <h1>{profileData.name}</h1>
            <p className="text-[var(--text-mid)] mb-2">{profileData.college}</p>
            <p className="text-sm text-[var(--text-mid)] mb-3">{profileData.department}</p>

            <div className="flex flex-wrap items-center gap-3 mb-4">
              <div className="flex items-center gap-2 bg-white px-3 py-1.5 rounded-[var(--radius-pill)] border border-[var(--gray-200)]">
                <div className="w-5 h-5 bg-[var(--navy)] rounded flex items-center justify-center">
                  <span className="text-white text-xs font-bold">T</span>
                </div>
                <span className="text-sm font-medium">{profileData.drive}</span>
              </div>

              <div className="flex items-center gap-1.5 px-3 py-1.5 bg-[var(--orange)] text-white rounded-[var(--radius-pill)] text-sm font-medium">
                <Zap className="w-4 h-4" />
                {profileData.xp} XP
              </div>
            </div>

            <div className="flex flex-wrap gap-2 mb-4">
              {profileData.skills.map((skill, index) => (
                <SkillTag key={index} label={skill} color="teal" />
              ))}
            </div>

            <div className="max-w-md">
              <ProgressBar
                value={profileData.completeness}
                label="Profile Completeness"
                color="teal"
              />
            </div>
          </div>

          <div>
            <Button
              variant={isEditing ? 'secondary' : 'primary'}
              onClick={() => setIsEditing(!isEditing)}
            >
              {isEditing ? 'Cancel' : 'Edit Profile'}
            </Button>
          </div>
        </div>

        {profileData.completeness < 100 && (
          <div className="mt-6 p-4 bg-amber-50 border-l-4 border-[var(--amber)] rounded-[var(--radius-md)]">
            <p className="text-sm text-[var(--text-dark)] font-medium">
              Complete your profile to improve visibility to recruiters
            </p>
          </div>
        )}
      </section>

      {/* Documents & Resume */}
      <section className="bg-white rounded-[var(--radius-lg)] p-6 shadow-[var(--shadow-card)]">
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-2">
            <FileText className="w-5 h-5 text-[var(--teal)]" />
            <h2>Documents & Resume</h2>
          </div>
        </div>

        {/* Upload Zone */}
        <div className="mb-6 p-8 border-2 border-dashed border-[var(--teal)] rounded-[var(--radius-md)] bg-[var(--teal-light)] hover:bg-[var(--teal-light)]/80 transition-colors cursor-pointer">
          <div className="text-center">
            <Upload className="w-12 h-12 text-[var(--teal)] mx-auto mb-3" />
            <p className="text-sm font-medium text-[var(--text-dark)] mb-1">
              Drag & drop or click to upload
            </p>
            <p className="text-xs text-[var(--text-mid)]">
              PDF, DOC, DOCX up to 10MB
            </p>
          </div>
        </div>

        {/* Uploaded Documents */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
          {documents.map((doc) => (
            <div
              key={doc.id}
              className="p-4 border border-[var(--gray-200)] rounded-[var(--radius-md)] hover:shadow-md transition-shadow"
            >
              <div className="flex items-start gap-3">
                <div className="p-2 bg-red-100 rounded-lg flex-shrink-0">
                  <FileText className="w-5 h-5 text-red-600" />
                </div>
                <div className="flex-1 min-w-0">
                  <h4 className="text-sm font-medium text-[var(--text-dark)] truncate">{doc.name}</h4>
                  <p className="text-xs text-[var(--text-mid)] mt-1">
                    {doc.size} • {doc.uploadedAt}
                  </p>
                  <div className="flex gap-2 mt-3">
                    <Button variant="ghost" size="sm" icon={Download}>
                      Download
                    </Button>
                    <Button variant="ghost" size="sm" icon={Trash2} className="text-[var(--red)]">
                      Delete
                    </Button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Certificate Example */}
        <div className="mt-6 p-6 border-2 border-[var(--gold)] rounded-[var(--radius-md)] bg-amber-50 shadow-lg">
          <div className="flex items-start gap-4">
            <Award className="w-8 h-8 text-[var(--gold)] flex-shrink-0" />
            <div className="flex-1">
              <h4 className="font-semibold text-[var(--text-dark)] mb-1">
                React Fundamentals Certificate
              </h4>
              <p className="text-sm text-[var(--text-mid)] mb-3">
                Completed on April 20, 2026 • Verification: #PRGTI-2026-4532
              </p>
              <Button variant="secondary" size="sm" icon={Download}>
                Download Certificate
              </Button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

function Zap(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" {...props}>
      <path d="M13 2L3 14h8l-1 8 10-12h-8l1-8z" />
    </svg>
  );
}
