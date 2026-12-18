import { createClient } from "@supabase/supabase-js";
import { revalidatePath } from "next/cache";
import { NextRequest, NextResponse } from "next/server";
import crypto from "crypto";

// Admin Supabase client (bypasses RLS)
const supabaseAdmin = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.SUPABASE_SERVICE_ROLE_KEY!,
  {
    auth: { persistSession: false, autoRefreshToken: false },
  }
);

const GITHUB_USERNAME = "Dev-Fredy";

// Format "my-cool-repo" → "My Cool Repo"
function formatRepoName(name: string) {
  return name
    .replace(/[-_]/g, " ")
    .replace(/\b\w/g, (char) => char.toUpperCase());
}

async function syncReposFromGitHub() {
  // 1. Fetch public repos from GitHub
  const headers: HeadersInit = {
    Accept: "application/vnd.github+json",
  };
  if (process.env.GITHUB_TOKEN) {
    headers.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`;
  }

  const res = await fetch(
    `https://api.github.com/users/${GITHUB_USERNAME}/repos?per_page=100&sort=updated`,
    { headers, next: { revalidate: 0 } }
  );

  if (!res.ok) {
    throw new Error(`GitHub API error: ${res.status} ${res.statusText}`);
  }

  const repos: any[] = await res.json();

  // 2. Filter: only repos with 'portfolio' topic (or AI_Systems fallback)
  const filteredRepos = repos.filter((repo) => {
    const topics: string[] = repo.topics || [];
    return topics.includes("portfolio") || repo.name === "AI_Systems";
  });

  // 3. Map to Supabase schema
  const mappedProjects = filteredRepos.map((repo) => {
    const topics: string[] = repo.topics || [];
    const techStack = topics.filter((t) => t !== "portfolio");
    if (repo.language && !techStack.includes(repo.language)) {
      techStack.push(repo.language);
    }

    return {
      github_id: repo.id,
      title: formatRepoName(repo.name),
      description: repo.description || "No description provided.",
      tech_stack: techStack,
      github_url: repo.html_url,
      live_url: repo.homepage || null,
      stars: repo.stargazers_count,
      updated_at: repo.pushed_at,
    };
  });

  // 4. Upsert into Supabase
  if (mappedProjects.length > 0) {
    const { error: upsertError } = await supabaseAdmin
      .from("projects")
      .upsert(mappedProjects, { onConflict: "github_id" });
    if (upsertError) throw upsertError;
  }

  // 5. Auto-delete: remove rows whose github_id is no longer in the filtered list
  const currentGitHubIds = mappedProjects.map((p) => p.github_id);
  const { data: existingRows, error: fetchError } = await supabaseAdmin
    .from("projects")
    .select("id, github_id")
    .not("github_id", "is", null);
  if (fetchError) throw fetchError;

  const toDelete = (existingRows || []).filter(
    (row) => !currentGitHubIds.includes(row.github_id)
  );

  if (toDelete.length > 0) {
    const idsToDelete = toDelete.map((r) => r.id);
    const { error: deleteError } = await supabaseAdmin
      .from("projects")
      .delete()
      .in("id", idsToDelete);
    if (deleteError) throw deleteError;
  }

  // 6. Revalidate homepage
  revalidatePath("/");

  return {
    synced: mappedProjects.length,
    deleted: toDelete.length,
    titles: mappedProjects.map((p) => p.title),
  };
}

// ---------------------- POST: GitHub Webhook ----------------------
export async function POST(req: NextRequest) {
  const signature = req.headers.get("x-hub-signature-256");
  const secret = process.env.GITHUB_WEBHOOK_SECRET;

  if (!signature || !secret) {
    return NextResponse.json(
      { error: "Missing signature or webhook secret." },
      { status: 401 }
    );
  }

  const body = await req.text();
  const expected =
    "sha256=" +
    crypto.createHmac("sha256", secret).update(body).digest("hex");

  const sigBuffer = Buffer.from(signature);
  const expectedBuffer = Buffer.from(expected);

  const isValid =
    sigBuffer.length === expectedBuffer.length &&
    crypto.timingSafeEqual(sigBuffer, expectedBuffer);

  if (!isValid) {
    return NextResponse.json({ error: "Invalid signature." }, { status: 401 });
  }

  try {
    const result = await syncReposFromGitHub();
    return NextResponse.json({ success: true, ...result });
  } catch (err: any) {
    return NextResponse.json(
      { error: err.message || "Sync failed." },
      { status: 500 }
    );
  }
}

// ---------------------- GET: Manual / Cron ----------------------
export async function GET(req: NextRequest) {
  const auth = req.headers.get("authorization");
  const cronSecret = process.env.CRON_SECRET;

  if (!auth || auth !== `Bearer ${cronSecret}`) {
    return NextResponse.json(
      { error: "Unauthorized. Use Bearer <CRON_SECRET>." },
      { status: 401 }
    );
  }

  try {
    const result = await syncReposFromGitHub();
    return NextResponse.json({ success: true, ...result });
  } catch (err: any) {
    return NextResponse.json(
      { error: err.message || "Sync failed." },
      { status: 500 }
    );
  }
}
