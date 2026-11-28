import { NextRequest, NextResponse } from "next/server";
import { GoogleGenAI } from "@google/genai";
import { getProjectsData } from "@/lib/data";
import type { Project } from "@/db/schema";
import {
  buildChatbotSystemInstruction,
  DEVELOPER_PROFILE,
  TECH_STACK,
} from "@/lib/profile";

export const dynamic = "force-dynamic";

interface IncomingMessage {
  role: "user" | "assistant";
  content: string;
}

/* Lightweight per-IP sliding-window rate limiter (15 requests / 60s) */
const RATE_WINDOW_MS = 60_000;
const RATE_MAX_REQUESTS = 15;
const rateLimitMap = new Map<string, number[]>();

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const timestamps = (rateLimitMap.get(ip) ?? []).filter(
    (t) => now - t < RATE_WINDOW_MS
  );
  if (timestamps.length >= RATE_MAX_REQUESTS) {
    rateLimitMap.set(ip, timestamps);
    return true;
  }
  timestamps.push(now);
  rateLimitMap.set(ip, timestamps);
  // Prevent unbounded memory growth
  if (rateLimitMap.size > 500) {
    for (const [key, list] of rateLimitMap.entries()) {
      if (list.every((t) => now - t >= RATE_WINDOW_MS)) {
        rateLimitMap.delete(key);
      }
    }
  }
  return false;
}

/* Normalize chat history so Gemini never crashes on leading model turns or consecutive same roles */
function normalizeForGemini(history: IncomingMessage[]) {
  const mapped: Array<{ role: "user" | "model"; text: string }> = [];

  for (const item of history) {
    const role = item.role === "assistant" ? "model" : "user";
    const text = item.content.trim().slice(0, 1200);
    if (!text) continue;

    // Gemini requires conversation history to start with a user turn
    if (mapped.length === 0 && role === "model") continue;

    const prev = mapped[mapped.length - 1];
    if (prev && prev.role === role) {
      prev.text = `${prev.text}\n${text}`.slice(0, 1600);
    } else {
      mapped.push({ role, text });
    }
  }

  return mapped.map((m) => ({
    role: m.role,
    parts: [{ text: m.text }],
  }));
}

/* Detect Bisaya / Cebuano / Taglish phrasing for warm bilingual fallback */
function looksBisaya(text: string): boolean {
  return /\b(unsa|kinsa|asa|kanus-a|ngano|giunsa|pwede|ba|kaayo|nindot|chada|bay|bai|niya|nimo|akong|imong|trabaho|kaila|maayo|kamusta|kumusta|palihug|salamat)\b/i.test(
    text
  );
}

/* Smart deterministic fallback responder so visitors NEVER hit a broken error screen */
function buildSmartFallbackReply(
  userQuery: string,
  liveProjects: Project[]
): string {
  const q = userQuery.toLowerCase();
  const bisaya = looksBisaya(q);

  // Greeting
  if (/^(hi|hello|hey|yo|kumusta|kamusta|good\s*(morning|afternoon|evening))\b/i.test(q.trim())) {
    return bisaya
      ? `Kumusta! Ako ang portfolio assistant ni **${DEVELOPER_PROFILE.fullName}**. Pwede ka mangutana about sa iyang tech stack, BSIT ug TESDA Creative Web Design background, mga live projects, o unsaon siya pag-contact!`
      : `Hi! I'm the portfolio assistant for **${DEVELOPER_PROFILE.fullName}**. Ask me about his full-stack skills, BSIT & TESDA Creative Web Design credentials, live projects, or how to reach him!`;
  }

  // Contact / Hire / Availability
  if (/(contact|email|hire|freelance|reach|message|github|linkedin|available|rate|quote)/i.test(q)) {
    return bisaya
      ? `Available si Conybeare para sa Full-Stack roles ug freelance projects!\n• Direct Contact Form: I-scroll lang sa **Contact** section sa ubos (diretso ma-save sa iyang NeonDB inbox)\n• Email: ${DEVELOPER_PROFILE.email}\n• GitHub: ${DEVELOPER_PROFILE.githubUrl}\n• LinkedIn: ${DEVELOPER_PROFILE.linkedinUrl}`
      : `Conybeare is currently **${DEVELOPER_PROFILE.availability}**.\n• Use the **Contact** form on this page (messages save directly to his NeonDB inbox)\n• Email: ${DEVELOPER_PROFILE.email}\n• GitHub: ${DEVELOPER_PROFILE.githubUrl}\n• LinkedIn: ${DEVELOPER_PROFILE.linkedinUrl}`;
  }

  // Tech Stack / Skills
  if (/(stack|skill|tech|language|framework|database|next|react|vue|laravel|express|neon|postgres|mysql)/i.test(q)) {
    const stackList = TECH_STACK.map((t) => t.name).join(", ");
    return bisaya
      ? `Full-Stack Web Developer si Conybeare! Mao ni iyang core tech stack:\n**${stackList}**.\nFocus siya sa mobile-first UI/UX, relational databases (MySQL, PostgreSQL, NeonDB), ug clean full-stack architecture.`
      : `Conybeare is a Full-Stack Web Developer working with:\n**${stackList}**.\nHe specializes in mobile-first web apps, relational database modeling (MySQL, PostgreSQL, NeonDB), and full-stack deployments on Vercel.`;
  }

  // Background / Education / TESDA / Who is Conybeare
  if (/(background|about|who|kinsa|education|school|bsit|tesda|cert|degree|experience|story)/i.test(q)) {
    return bisaya
      ? `Si **${DEVELOPER_PROFILE.fullName}** usa ka **${DEVELOPER_PROFILE.role}** nga naay **${DEVELOPER_PROFILE.education}** background ug **${DEVELOPER_PROFILE.certification}**. Nag-build siya og real-world full-stack systems gamit ang Next.js, React, Vue/Quasar, Laravel, Express.js, ug PostgreSQL/NeonDB.`
      : `**${DEVELOPER_PROFILE.fullName}** is a **${DEVELOPER_PROFILE.role}** with a **${DEVELOPER_PROFILE.education}** background and is **${DEVELOPER_PROFILE.certification}**. He builds responsive, production-ready full-stack web apps using Next.js, React, Vue/Quasar, Laravel, Express.js, and PostgreSQL/NeonDB.`;
  }

  // Specific project match
  const matchedProject = liveProjects.find(
    (p) =>
      q.includes(p.title.toLowerCase()) ||
      p.slug.split("-").some((part) => part.length > 3 && q.includes(part))
  );
  if (matchedProject) {
    return bisaya
      ? `**${matchedProject.title}** (${matchedProject.category}) — ${matchedProject.tagline}.\n${matchedProject.summary}\n• Tech: ${matchedProject.techStack.join(", ")}\n• Live Demo: ${matchedProject.liveUrl}`
      : `**${matchedProject.title}** (${matchedProject.category}) — ${matchedProject.tagline}.\n${matchedProject.summary}\n• Tech Stack: ${matchedProject.techStack.join(", ")}\n• Live Demo: ${matchedProject.liveUrl}`;
  }

  // General Projects query
  if (/(project|build|work|portfolio|app|website|demo|best|featured|buhat)/i.test(q)) {
    const topList = liveProjects
      .slice(0, 4)
      .map((p) => `• **${p.title}** (${p.category}) — ${p.tagline}`)
      .join("\n");
    return bisaya
      ? `Naa'y **${liveProjects.length} live projects** si Conybeare sa iyang portfolio! Mao ni ang uban nga highlights:\n${topList}\nI-tap lang bisan asa nga project card para makita ang full Case Study ug live demo.`
      : `Conybeare has **${liveProjects.length} live deployed projects** showcased here! Highlights include:\n${topList}\nTap any project card to view its full Case Study and live deployment.`;
  }

  // Guardrail fallback for off-topic or unrecognized questions
  return bisaya
    ? `Focused ra ko sa mga pangutana about sa portfolio ni **${DEVELOPER_PROFILE.fullName}** — sama sa iyang tech stack, BSIT & TESDA Creative Web Design background, mga live projects, o unsaon siya pag-hire/contact. Unsa imong gusto mahibaw-an about niya?`
    : `I'm focused on answering questions about **${DEVELOPER_PROFILE.fullName}**'s portfolio — including his full-stack skills, BSIT & TESDA Creative Web Design background, live projects, and how to contact or hire him. What would you like to know?`;
}

const GEMINI_MODELS = ["gemini-2.5-flash", "gemini-2.0-flash"];

export async function POST(req: NextRequest) {
  try {
    const forwardedFor = req.headers.get("x-forwarded-for");
    const clientIp =
      forwardedFor?.split(",")[0]?.trim() ||
      req.headers.get("x-real-ip") ||
      "anonymous";

    if (isRateLimited(clientIp)) {
      return NextResponse.json(
        {
          reply:
            "Whoa, you're asking super fast! Please wait a few seconds before sending your next message.",
        },
        { status: 429 }
      );
    }

    let body: { messages?: IncomingMessage[]; message?: string };
    try {
      body = (await req.json()) as {
        messages?: IncomingMessage[];
        message?: string;
      };
    } catch {
      return NextResponse.json(
        { error: "Invalid request payload." },
        { status: 400 }
      );
    }

    const incomingHistory: IncomingMessage[] = Array.isArray(body.messages)
      ? body.messages
          .filter(
            (m): m is IncomingMessage =>
              Boolean(m) &&
              (m.role === "user" || m.role === "assistant") &&
              typeof m.content === "string" &&
              m.content.trim().length > 0
          )
          .slice(-10)
      : typeof body.message === "string" && body.message.trim().length > 0
        ? [{ role: "user", content: body.message.trim() }]
        : [];

    const latestUserMessage = [...incomingHistory]
      .reverse()
      .find((m) => m.role === "user")?.content;

    if (incomingHistory.length === 0 || !latestUserMessage) {
      return NextResponse.json(
        { error: "Please provide a message to Ask Conybeare AI." },
        { status: 400 }
      );
    }

    // Query live projects from NeonDB so answers stay 100% up-to-date
    const { items: liveProjects, isLiveDb } = await getProjectsData();

    const apiKey = process.env.GEMINI_API_KEY?.trim().replace(/^["']|["']$/g, "").trim();
    if (!apiKey || apiKey === "your-gemini-api-key-here") {
      return NextResponse.json(
        {
          reply: buildSmartFallbackReply(latestUserMessage, liveProjects),
          groundedProjectsCount: liveProjects.length,
          source: "smart-fallback",
        },
        { status: 200 }
      );
    }

    const systemInstruction = buildChatbotSystemInstruction(liveProjects);
    const contents = normalizeForGemini(incomingHistory);
    const ai = new GoogleGenAI({ apiKey });

    for (const modelName of GEMINI_MODELS) {
      try {
        const response = await ai.models.generateContent({
          model: modelName,
          contents,
          config: {
            systemInstruction,
            temperature: 0.4,
            maxOutputTokens: 480,
          },
        });

        const reply = response.text?.trim();
        if (reply) {
          return NextResponse.json({
            reply,
            groundedProjectsCount: liveProjects.length,
            source: isLiveDb ? "neondb" : "seed-fallback",
          });
        }
      } catch (modelErr) {
        console.warn(`Gemini model ${modelName} failed, trying fallback:`, modelErr);
      }
    }

    // Graceful degradation: never break for visitors even if Gemini quota is hit
    return NextResponse.json({
      reply: buildSmartFallbackReply(latestUserMessage, liveProjects),
      groundedProjectsCount: liveProjects.length,
      source: "smart-fallback",
    });
  } catch (error) {
    console.error("Ask Conybeare AI error:", error);
    return NextResponse.json(
      {
        reply: `I'm here to help with questions about **${DEVELOPER_PROFILE.fullName}**'s skills, projects, and contact info. You can also reach him directly via the Contact section or at ${DEVELOPER_PROFILE.email}.`,
      },
      { status: 200 }
    );
  }
}
