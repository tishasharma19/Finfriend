import { useParams, useLocation } from "wouter";
import { lessons } from "@/data/curriculum";
import { useAuth } from "@/context/auth";
import { AppLayout } from "@/components/app-layout";
import { ArrowLeft, ArrowRight, ExternalLink, Play, CheckCircle, BookOpen } from "lucide-react";

function getYouTubeId(url: string): string | null {
  const match = url.match(/(?:v=|youtu\.be\/)([A-Za-z0-9_-]{11})/);
  return match ? match[1] : null;
}

export default function ModulePage() {
  const params = useParams<{ lessonId: string; moduleId: string }>();
  const { lessonId, moduleId } = params;
  const { user, completeModule } = useAuth();
  const [, navigate] = useLocation();

  const lesson = lessons.find((l) => l.id === lessonId);
  if (!lesson) return (
    <div className="min-h-screen flex items-center justify-center bg-[#F5EFE6]">
      <button onClick={() => navigate("/learning-hub")} className="text-[#654633] underline cursor-pointer">Back to Learning Hub</button>
    </div>
  );

  const moduleIdx = lesson.modules.findIndex((m) => m.id === moduleId);
  const mod = lesson.modules[moduleIdx];
  if (!mod) return (
    <div className="min-h-screen flex items-center justify-center bg-[#F5EFE6]">
      <button onClick={() => navigate("/learning-hub")} className="text-[#654633] underline cursor-pointer">Back</button>
    </div>
  );

  const prevModule = moduleIdx > 0 ? lesson.modules[moduleIdx - 1] : null;
  const isDone = user?.completedModules.includes(mod.id);

  const lessonBgs = ["#FEDEE9", "#EAEAF4", "#F8E5E5"];
  const bg = lessonBgs[lesson.number - 1] || "#FAF5EE";

  const handleCompleteAndQuiz = () => {
    if (!isDone) completeModule(mod.id);
    navigate(`/lesson/${lessonId}/module/${moduleId}/quiz`);
  };

  return (
    <AppLayout>
      <div className="max-w-3xl mx-auto px-4 lg:px-8 pt-4 lg:pt-8">
        <button
          onClick={() => navigate("/learning-hub")}
          className="flex items-center gap-2 text-sm text-[#a08070] hover:text-[#654633] transition-colors mb-4"
        >
          <ArrowLeft className="w-4 h-4" /> Learning Hub
        </button>

        <div className="flex items-center gap-2 text-xs text-[#a08070] mb-1">
          <span className="font-semibold text-[#654633]">{lesson.icon} {lesson.title}</span>
          <span>/</span>
          <span className="font-medium text-[#2d1810]">Module {moduleIdx + 1} of {lesson.modules.length}</span>
        </div>

        <div className="flex items-start justify-between gap-4 mb-6">
          <div>
            <h1 className="text-xl lg:text-2xl font-bold text-[#2d1810]">{mod.title}</h1>
            <p className="text-sm text-[#a08070] mt-0.5">{mod.videos.length} videos · 3 quiz questions</p>
          </div>
          {isDone && (
            <span className="flex items-center gap-1.5 text-xs bg-[#FEDEE9] text-[#a03050] px-3 py-1.5 rounded-full font-bold border border-[#f0c0cc] flex-shrink-0">
              <CheckCircle className="w-3.5 h-3.5" /> Completed
            </span>
          )}
        </div>

        <div className="mb-4">
          <div className="flex gap-1.5">
            {lesson.modules.map((m, i) => (
              <div key={m.id}
                className={`h-1.5 flex-1 rounded-full transition-colors ${
                  i < moduleIdx ? "bg-[#654633]"
                  : i === moduleIdx ? "bg-[#FFB98D]"
                  : "bg-[#F8E5E5]"
                }`}
              />
            ))}
          </div>
          <p className="text-[10px] text-[#a08070] mt-1.5">Module {moduleIdx + 1} of {lesson.modules.length}</p>
        </div>

        <div className="space-y-5 mb-6">
          {mod.videos.map((video, vIdx) => {
            const ytId = getYouTubeId(video.url);
            return (
              <div key={vIdx} className="bg-white rounded-2xl border border-[#F8E5E5] shadow-sm overflow-hidden">
                <div className="p-4 border-b border-[#FAF5EE]">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0 text-lg" style={{ backgroundColor: bg }}>
                        <Play className="w-4 h-4 text-[#654633] fill-[#654633]" />
                      </div>
                      <div>
                        <p className="text-sm font-semibold text-[#2d1810]">{video.title}</p>
                        <p className="text-xs text-[#a08070]">Video {vIdx + 1}</p>
                      </div>
                    </div>
                    <a href={video.url} target="_blank" rel="noopener noreferrer"
                      className="flex items-center gap-1.5 text-xs font-semibold text-[#654633] bg-[#FAF5EE] hover:bg-[#F8E5E5] px-3 py-1.5 rounded-lg transition-colors">
                      <ExternalLink className="w-3.5 h-3.5" /> Open
                    </a>
                  </div>
                </div>

                {ytId ? (
                  <div className="relative w-full" style={{ paddingBottom: "56.25%" }}>
                    <iframe
                      className="absolute inset-0 w-full h-full"
                      src={`https://www.youtube.com/embed/${ytId}?rel=0&modestbranding=1`}
                      title={video.title}
                      frameBorder="0"
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                      allowFullScreen
                    />
                  </div>
                ) : (
                  <div className="w-full h-32 bg-[#FAF5EE] flex items-center justify-center">
                    <a href={video.url} target="_blank" rel="noopener noreferrer" className="text-[#654633] hover:underline text-sm">Watch on YouTube →</a>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        <div className="bg-white rounded-2xl border border-[#F8E5E5] shadow-sm p-5 mb-5" style={{ backgroundColor: bg + "40" }}>
          <div className="flex items-center gap-3 mb-2">
            <div className="w-10 h-10 rounded-xl flex items-center justify-center" style={{ backgroundColor: bg }}>
              <BookOpen className="w-5 h-5 text-[#654633]" />
            </div>
            <div>
              <p className="font-bold text-[#2d1810] text-sm">Module Quiz Ready</p>
              <p className="text-xs text-[#a08070]">3 questions to test your knowledge</p>
            </div>
          </div>
          <button
            onClick={handleCompleteAndQuiz}
            className="w-full mt-2 py-3.5 rounded-xl bg-[#654633] text-[#FAF5EE] font-bold text-sm hover:bg-[#533827] transition-colors flex items-center justify-center gap-2"
          >
            {isDone ? "Retake Module Quiz" : "Complete & Take Quiz"} →
          </button>
        </div>

        <div className="flex items-center justify-between pb-8">
          {prevModule ? (
            <button
              onClick={() => navigate(`/lesson/${lessonId}/module/${prevModule.id}`)}
              className="flex items-center gap-1.5 px-4 py-2.5 rounded-xl border border-[#F8E5E5] bg-white text-[#654633] text-xs font-semibold hover:bg-[#FAF5EE] transition-colors"
            >
              <ArrowLeft className="w-3.5 h-3.5" /> Previous Module
            </button>
          ) : (
            <button
              onClick={() => navigate("/learning-hub")}
              className="flex items-center gap-1.5 px-4 py-2.5 rounded-xl border border-[#F8E5E5] bg-white text-[#a08070] text-xs font-medium hover:bg-[#FAF5EE] transition-colors"
            >
              <ArrowLeft className="w-3.5 h-3.5" /> All Lessons
            </button>
          )}
        </div>
      </div>
    </AppLayout>
  );
}
