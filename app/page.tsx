import HeroCard from "@/components/HeroCard";
import Sidebar from "@/components/Sidebar";
import CourseCard from "@/components/CourseCard";
import { supabase } from "@/lib/supabase";

export default async function Home() {
  const { data: courses } = await supabase
    .from("courses")
    .select("*");

  return (
    <main className="min-h-screen bg-[#09090B] text-white">
      <div className="flex">
        <Sidebar />

        <section className="flex-1 p-6">
          <div className="grid gap-4 lg:grid-cols-3">

            <div className="lg:col-span-2">
              <HeroCard />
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

            {courses?.map((course) => (
              <CourseCard
                key={course.id}
                title={course.title}
                progress={course.progress}
              />
            ))}

          </div>
        </section>
      </div>
    </main>
  );
}