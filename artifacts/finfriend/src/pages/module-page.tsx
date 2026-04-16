import { useParams, Link } from "wouter";
import { lessons } from "@/data/curriculum";
import { ArrowLeft, ArrowRight, ExternalLink, Play, BookOpen } from "lucide-react";

function getYouTubeId(url: string): string | null {
  const match = url.match(/(?:v=|youtu\.be\/)([A-Za-z0-9_-]{11})/);
  return match ? match[1] : null;
}

function ModulePage() {
  const params = useParams<{ lessonId: string; moduleId: string }>();
  const { lessonId, moduleId } = params;

  const lesson = lessons.find((l) => l.id === lessonId);
  if (!lesson) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <p className="text-xl text-slate-500">Lesson not found.</p>
          <Link href="/learning-hub">
            <span className="text-green-600 underline mt-2 block cursor-pointer">Back to Learning Hub</span>
          </Link>
        </div>
      </div>
    );
  }

  const moduleIdx = lesson.modules.findIndex((m) => m.id === moduleId);
  const mod = lesson.modules[moduleIdx];

  if (!mod) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <p className="text-xl text-slate-500">Module not found.</p>
          <Link href="/learning-hub">
            <span className="text-green-600 underline mt-2 block cursor-pointer">Back to Learning Hub</span>
          </Link>
        </div>
      </div>
    );
  }

  const prevModule = moduleIdx > 0 ? lesson.modules[moduleIdx - 1] : null;
  const nextModule = moduleIdx < lesson.modules.length - 1 ? lesson.modules[moduleIdx + 1] : null;
  const isLastModule = moduleIdx === lesson.modules.length - 1;

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-green-50">
      <div className="max-w-3xl mx-auto px-4 py-8">
        <div className="mb-6">
          <Link href="/learning-hub">
            <button className="flex items-center gap-2 text-sm text-slate-500 hover:text-slate-800 transition-colors mb-4">
              <ArrowLeft className="w-4 h-4" />
              Back to Learning Hub
            </button>
          </Link>

          <div className="flex items-center gap-2 text-xs text-slate-400 mb-2">
            <span className={`${lesson.color} font-medium`}>{lesson.icon} {lesson.title}</span>
            <span>/</span>
            <span>Module {moduleIdx + 1} of {lesson.modules.length}</span>
          </div>

          <h1 className="text-2xl font-bold text-slate-800">{mod.title}</h1>
          <p className="text-slate-500 text-sm mt-1">{mod.videos.length} videos in this module</p>
        </div>

        <div className="space-y-4">
          {mod.videos.map((video, vIdx) => {
            const ytId = getYouTubeId(video.url);
            return (
              <div key={vIdx} className="bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden">
                <div className="p-5">
                  <div className="flex items-start justify-between gap-3 mb-4">
                    <div className="flex items-center gap-3">
                      <div className="w-9 h-9 bg-red-50 rounded-xl flex items-center justify-center flex-shrink-0">
                        <Play className="w-4 h-4 text-red-500 fill-red-500" />
                      </div>
                      <div>
                        <p className="text-sm font-semibold text-slate-700">{video.title}</p>
                        <p className="text-xs text-slate-400 mt-0.5">Video {vIdx + 1}</p>
                      </div>
                    </div>
                    <a
                      href={video.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-1.5 text-xs font-medium text-blue-600 hover:text-blue-800 bg-blue-50 hover:bg-blue-100 px-3 py-1.5 rounded-lg transition-colors flex-shrink-0"
                    >
                      <ExternalLink className="w-3.5 h-3.5" />
                      Open in YouTube
                    </a>
                  </div>

                  {ytId ? (
                    <div className="relative w-full rounded-xl overflow-hidden bg-slate-100" style={{ paddingBottom: "56.25%" }}>
                      <iframe
                        className="absolute inset-0 w-full h-full"
                        src={`https://www.youtube.com/embed/${ytId}`}
                        title={video.title}
                        frameBorder="0"
                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                        allowFullScreen
                      />
                    </div>
                  ) : (
                    <div className="w-full h-40 bg-slate-50 rounded-xl flex items-center justify-center border border-slate-200">
                      <a
                        href={video.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-blue-600 hover:underline text-sm"
                      >
                        Watch Video
                      </a>
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>

        <div className="mt-8 flex items-center justify-between gap-4">
          <div>
            {prevModule ? (
              <Link href={`/lesson/${lessonId}/module/${prevModule.id}`}>
                <button className="flex items-center gap-2 px-4 py-2.5 rounded-xl border border-slate-200 bg-white text-slate-600 hover:bg-slate-50 text-sm font-medium transition-colors">
                  <ArrowLeft className="w-4 h-4" />
                  Previous Module
                </button>
              </Link>
            ) : (
              <Link href="/learning-hub">
                <button className="flex items-center gap-2 px-4 py-2.5 rounded-xl border border-slate-200 bg-white text-slate-600 hover:bg-slate-50 text-sm font-medium transition-colors">
                  <ArrowLeft className="w-4 h-4" />
                  Back to Hub
                </button>
              </Link>
            )}
          </div>

          <div>
            {isLastModule ? (
              <Link href={`/lesson/${lessonId}/quiz`}>
                <button className="flex items-center gap-2 px-6 py-2.5 rounded-xl bg-amber-500 hover:bg-amber-600 text-white font-semibold text-sm transition-colors shadow-sm">
                  <BookOpen className="w-4 h-4" />
                  Take the Quiz
                </button>
              </Link>
            ) : nextModule ? (
              <Link href={`/lesson/${lessonId}/module/${nextModule.id}`}>
                <button className="flex items-center gap-2 px-6 py-2.5 rounded-xl bg-green-500 hover:bg-green-600 text-white font-semibold text-sm transition-colors shadow-sm">
                  Next Module
                  <ArrowRight className="w-4 h-4" />
                </button>
              </Link>
            ) : null}
          </div>
        </div>
      </div>
    </div>
  );
}

export default ModulePage;
