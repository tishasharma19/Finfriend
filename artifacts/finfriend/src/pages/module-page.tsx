import { useParams, Link } from "wouter";
import { lessons } from "@/data/curriculum";
import { useAuth } from "@/context/auth";
import { Navbar } from "@/components/navbar";
import { ArrowLeft, ArrowRight, ExternalLink, Play, BookOpen } from "lucide-react";

function getYouTubeId(url: string): string | null {
  const match = url.match(/(?:v=|youtu\.be\/)([A-Za-z0-9_-]{11})/);
  return match ? match[1] : null;
}

export default function ModulePage() {
  const params = useParams<{ lessonId: string; moduleId: string }>();
  const { lessonId, moduleId } = params;
  const { user, completeModule } = useAuth();

  const lesson = lessons.find((l) => l.id === lessonId);
  if (!lesson) return (
    <div className="min-h-screen flex items-center justify-center bg-[#F5EFE6]">
      <div className="text-center">
        <p className="text-[#a08070]">Lesson not found.</p>
        <Link href="/learning-hub"><span className="text-[#654633] underline mt-2 block cursor-pointer">Back to Learning Hub</span></Link>
      </div>
    </div>
  );

  const moduleIdx = lesson.modules.findIndex((m) => m.id === moduleId);
  const mod = lesson.modules[moduleIdx];
  if (!mod) return (
    <div className="min-h-screen flex items-center justify-center bg-[#F5EFE6]">
      <div className="text-center">
        <p className="text-[#a08070]">Module not found.</p>
        <Link href="/learning-hub"><span className="text-[#654633] underline mt-2 block cursor-pointer">Back</span></Link>
      </div>
    </div>
  );

  const prevModule = moduleIdx > 0 ? lesson.modules[moduleIdx - 1] : null;
  const nextModule = moduleIdx < lesson.modules.length - 1 ? lesson.modules[moduleIdx + 1] : null;
  const isLastModule = moduleIdx === lesson.modules.length - 1;
  const isDone = user?.completedModules.includes(mod.id);

  const lessonBgs = ["#FEDEE9", "#EAEAF4", "#F8E5E5"];
  const bg = lessonBgs[lesson.number - 1] || "#FAF5EE";

  return (
    <div className="min-h-screen bg-[#F5EFE6] pb-24">
      <div className="max-w-2xl mx-auto px-4 pt-6">
        <Link href="/learning-hub">
          <button className="flex items-center gap-2 text-sm text-[#a08070] hover:text-[#654633] transition-colors mb-4">
            <ArrowLeft className="w-4 h-4" /> Back to Learning Hub
          </button>
        </Link>

        <div className="flex items-center gap-2 text-xs text-[#a08070] mb-2">
          <span className="font-semibold text-[#654633]">{lesson.icon} {lesson.title}</span>
          <span>/</span>
          <span>Module {moduleIdx + 1} of {lesson.modules.length}</span>
        </div>

        <h1 className="text-xl font-bold text-[#2d1810] mb-1">{mod.title}</h1>
        <p className="text-sm text-[#a08070] mb-5">{mod.videos.length} videos in this module</p>

        <div className="space-y-4">
          {mod.videos.map((video, vIdx) => {
            const ytId = getYouTubeId(video.url);
            return (
              <div key={vIdx} className="bg-white rounded-2xl border border-[#F8E5E5] shadow-sm overflow-hidden">
                <div className="p-4">
                  <div className="flex items-start justify-between gap-3 mb-3">
                    <div className="flex items-center gap-3">
                      <div className="w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0" style={{ backgroundColor: bg }}>
                        <Play className="w-4 h-4 text-[#654633] fill-[#654633]" />
                      </div>
                      <div>
                        <p className="text-sm font-semibold text-[#2d1810]">{video.title}</p>
                        <p className="text-xs text-[#a08070] mt-0.5">Video {vIdx + 1}</p>
                      </div>
                    </div>
                    <a href={video.url} target="_blank" rel="noopener noreferrer"
                      className="flex items-center gap-1.5 text-xs font-semibold text-[#654633] hover:text-[#533827] bg-[#FAF5EE] hover:bg-[#F8E5E5] px-3 py-1.5 rounded-lg transition-colors flex-shrink-0">
                      <ExternalLink className="w-3.5 h-3.5" /> YouTube
                    </a>
                  </div>

                  {ytId ? (
                    <div className="relative w-full rounded-xl overflow-hidden bg-[#FAF5EE]" style={{ paddingBottom: "56.25%" }}>
                      <iframe className="absolute inset-0 w-full h-full" src={`https://www.youtube.com/embed/${ytId}`}
                        title={video.title} frameBorder="0"
                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                        allowFullScreen />
                    </div>
                  ) : (
                    <div className="w-full h-32 bg-[#FAF5EE] rounded-xl flex items-center justify-center border border-[#F8E5E5]">
                      <a href={video.url} target="_blank" rel="noopener noreferrer" className="text-[#654633] hover:underline text-sm">Watch Video</a>
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>

        {!isDone && (
          <button
            onClick={() => completeModule(mod.id)}
            className="w-full mt-5 py-3.5 rounded-2xl bg-[#654633] text-[#FAF5EE] font-semibold text-sm hover:bg-[#533827] transition-colors"
          >
            Mark Module as Complete ✓
          </button>
        )}
        {isDone && (
          <div className="w-full mt-5 py-3 rounded-2xl bg-[#FEDEE9] text-[#a03050] font-semibold text-sm text-center border border-[#f0c0cc]">
            Module Completed ✓
          </div>
        )}

        <div className="mt-4 flex items-center justify-between gap-3">
          <div>
            {prevModule ? (
              <Link href={`/lesson/${lessonId}/module/${prevModule.id}`}>
                <button className="flex items-center gap-1.5 px-4 py-2.5 rounded-xl border border-[#F8E5E5] bg-white text-[#654633] text-xs font-semibold hover:bg-[#FAF5EE] transition-colors">
                  <ArrowLeft className="w-3.5 h-3.5" /> Previous
                </button>
              </Link>
            ) : (
              <Link href="/learning-hub">
                <button className="flex items-center gap-1.5 px-4 py-2.5 rounded-xl border border-[#F8E5E5] bg-white text-[#a08070] text-xs font-medium hover:bg-[#FAF5EE] transition-colors">
                  <ArrowLeft className="w-3.5 h-3.5" /> Hub
                </button>
              </Link>
            )}
          </div>
          <div>
            {isLastModule ? (
              <Link href={`/lesson/${lessonId}/quiz`}>
                <button className="flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs font-bold transition-colors shadow-sm text-[#3d2010]" style={{ backgroundColor: "#FFB98D" }}>
                  <BookOpen className="w-3.5 h-3.5" /> Take Quiz
                </button>
              </Link>
            ) : nextModule ? (
              <Link href={`/lesson/${lessonId}/module/${nextModule.id}`}>
                <button className="flex items-center gap-1.5 px-5 py-2.5 rounded-xl bg-[#654633] text-[#FAF5EE] text-xs font-bold hover:bg-[#533827] transition-colors shadow-sm">
                  Next <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </Link>
            ) : null}
          </div>
        </div>
      </div>
      <Navbar />
    </div>
  );
}
