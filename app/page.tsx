import HeroCard from "@/components/HeroCard";
import Sidebar from "@/components/Sidebar";
import CourseCard from "@/components/CourseCard";
import { supabase } from "@/lib/supabase";

export default async function Home() {
  const { data: courses, error } = await supabase
    .from("courses")
    .select("*");

  const { data: profile } = await supabase
    .from("profile")
    .select("*")
    .single();

  if (error) {
    return (
      <main className="min-h-screen flex items-center justify-center bg-[#09090B] text-white">
        <div className="rounded-3xl border border-red-500/20 bg-red-500/10 p-6">
          Failed to load courses from Supabase.
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-[#09090B] text-white">
      <div className="flex">
        <Sidebar />

        <section className="flex-1 p-6">
          <div className="grid gap-4 lg:grid-cols-3">

            <div className="lg:col-span-2">
              <HeroCard
                name={profile?.name ?? "Student"}
                streak={profile?.streak ?? 0}
              />
            </div>

            <article className="rounded-3xl border border-zinc-800 bg-zinc-900 p-6">
              <h2 className="text-xl font-semibold">
                Activity
              </h2>

              <div className="mt-6 grid grid-cols-7 gap-2">
                {[...Array(28)].map((_, i) => (
                  <div
                    key={i}
                    className={`h-4 w-4 rounded ${
                      i % 3 === 0
                        ? "bg-violet-500"
                        : "bg-zinc-700"
                    }`}
                  />
                ))}
              </div>
            </article>

            {courses && courses.length > 0 ? (
              courses.map((course) => (
                <CourseCard
                  key={course.id}
                  title={course.title}
                  progress={course.progress}
                />
              ))
            ) : (
              <article className="rounded-3xl border border-zinc-800 bg-zinc-900 p-6">
                <h3 className="text-lg font-semibold">
                  No Courses Found
                </h3>

                <p className="mt-2 text-zinc-400">
                  Add some courses to your Supabase database.
                </p>
              </article>
            )}

          </div>
        </section>
      </div>
    </main>
  );
}