import { cookies } from "next/headers";
import { createClient } from "@/lib/supabase/server";
import { PasscodeForm } from "./PasscodeForm";
import { ArrowLeft, Download } from "lucide-react";
import Link from "next/link";
import { ThemeToggle } from "@/components/ThemeToggle";

export default async function GuidesPage() {
  const cookieStore = await cookies();
  const session = cookieStore.get("kpsmun_guides_session");

  // 1. Soft Gate
  if (!session || session.value !== "granted") {
    return <PasscodeForm />;
  }

  // 2. Fetch Data
  const supabase = await createClient();
  
  if (!supabase) {
    return (
      <div className="min-h-screen bg-white dark:bg-black flex items-center justify-center p-6 text-black dark:text-white font-inter text-center">
        Database connection not available yet. Please add your Supabase environment variables.
      </div>
    );
  }

  const { data: guides, error } = await supabase
    .from("background_guides")
    .select(`
      id,
      title,
      file_path,
      uploaded_at,
      committee:committees (
        code,
        name
      )
    `)
    .order("uploaded_at", { ascending: false });

  // Generate signed URLs for all guides
  const guidesWithUrls = await Promise.all((guides || []).map(async (g) => {
    const { data: urlData } = await supabase
      .storage
      .from('guides') // The bucket name
      .createSignedUrl(g.file_path, 3600); // 1 hour expiry
    
    return {
      ...g,
      downloadUrl: urlData?.signedUrl || null
    };
  }));

  // Group by committee
  const groupedGuides = guidesWithUrls.reduce((acc, guide) => {
    const comm: any = guide.committee;
    const commCode = comm?.code || comm?.[0]?.code || "UNKNOWN";
    if (!acc[commCode]) acc[commCode] = [];
    acc[commCode].push(guide);
    return acc;
  }, {} as Record<string, typeof guidesWithUrls>);

  return (
    <div className="min-h-screen bg-white dark:bg-black px-6 sm:px-10 lg:px-16 py-12">
      <div className="max-w-5xl mx-auto">
        <div className="flex justify-between items-center mb-12">
          <Link href="/" className="inline-flex items-center gap-2 text-black/50 dark:text-white/50 hover:text-black dark:hover:text-white transition-colors font-inter text-sm uppercase tracking-widest">
            <ArrowLeft className="w-4 h-4" /> Back to Home
          </Link>
          <ThemeToggle />
        </div>
        
        <h1 className="font-podium text-4xl sm:text-6xl text-black dark:text-white mb-4 uppercase">Background Guides</h1>
        <p className="font-inter text-black/60 dark:text-white/60 mb-16 max-w-2xl">
          Welcome to the delegate portal. Download your committee's background guide to begin your research. These links expire in 1 hour; do not share them directly.
        </p>

        {Object.keys(groupedGuides).length === 0 ? (
          <div className="border border-black/10 dark:border-white/10 p-12 text-center bg-black/5 dark:bg-white/5">
            <p className="text-black/50 dark:text-white/50 font-inter text-lg">No guides have been uploaded yet.</p>
          </div>
        ) : (
          <div className="space-y-12">
            {Object.entries(groupedGuides).map(([commCode, items]) => (
              <div key={commCode}>
                <h2 className="font-podium text-2xl text-black dark:text-white mb-6 uppercase border-b border-black/20 dark:border-white/20 pb-4 tracking-widest">{commCode} - {((items[0].committee as any)?.name || (items[0].committee as any)?.[0]?.name || "")}</h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                  {items.map(guide => (
                    <div key={guide.id} className="border border-black/10 dark:border-white/10 bg-black/[0.02] dark:bg-white/[0.02] p-6 group hover:border-black/40 dark:hover:border-white/40 transition-colors flex flex-col h-full">
                      <h3 className="font-podium text-xl text-black dark:text-white mb-2 uppercase leading-tight">{guide.title}</h3>
                      <div className="text-black/40 dark:text-white/40 font-inter text-xs mb-8">
                        Added: {new Date(guide.uploaded_at).toLocaleDateString()}
                      </div>
                      
                      <div className="mt-auto">
                        {guide.downloadUrl ? (
                          <a 
                            href={guide.downloadUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-2 text-black dark:text-white font-inter text-xs tracking-widest uppercase hover:text-black/70 dark:hover:text-white/70 transition-colors"
                          >
                            <Download className="w-4 h-4" /> Download PDF
                          </a>
                        ) : (
                          <span className="text-red-500/80 dark:text-red-400/80 font-inter text-xs">File not found in storage</span>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
