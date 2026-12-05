import { readFile, writeFile, mkdir } from "node:fs/promises";
import path from "node:path";
import { FEATURED_REPO_NAMES } from "../src/constants/featured-projects";

const OWNER = "zkl2333";
const OUT_DIR = path.join(process.cwd(), "public", "data");
const TOP_COUNT = 6;
const BLOG_RSS_URL = "https://blog.zkl2333.com/rss.xml";

const SHANGHAI_DATE_FORMATTER = new Intl.DateTimeFormat("zh-CN", {
  timeZone: "Asia/Shanghai",
  year: "numeric",
  month: "2-digit",
  day: "2-digit",
});

// 用于存储rate limit信息
let rateLimit: ReturnType<typeof getRateLimitInfo> | undefined;

interface GitHubRepo {
  name: string;
  description: string;
  stargazers_count: number;
  language: string;
  html_url: string;
  archived?: boolean;
}

interface Project {
  name: string;
  description: string;
  stargazers_count: number;
  language: string;
  html_url: string;
}

interface GitHubPullRequest {
  title: string;
  html_url: string;
  created_at: string;
  state: string;
  repository_url: string;
  pull_request?: {
    merged_at: string | null;
  };
}

interface RepoInfo {
  stars: number;
  fullName: string;
  description: string;
}

interface ContributionRepo {
  repo_name: string;
  repo_full_name: string;
  repo_url: string;
  description: string;
  stars: number;
  prs: Array<{
    title: string;
    html_url: string;
    created_at: string;
    state: string;
  }>;
}

interface MetaData {
  generated_at: string;
  source: string;
  rate_limit?: {
    remaining: number;
    reset: number;
  };
}

export interface BlogPostItem {
  title: string;
  url: string;
  date: string;
  published_at: string;
  summary: string;
}

/**
 * 封装 GitHub API 请求，自动处理认证和错误
 */
async function ghRequest<T>(url: string): Promise<{ data: T; headers: Headers }> {
  const token = process.env.GITHUB_TOKEN || process.env.GH_TOKEN;

  const res = await fetch(url, {
    headers: {
      Accept: "application/vnd.github+json",
      "User-Agent": `${OWNER}-homepage-bot`,
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
    },
  });

  if (!res.ok) {
    const errorText = await res.text();
    throw new Error(`${res.status} ${res.statusText}: ${errorText}`);
  }

  return { data: (await res.json()) as T, headers: res.headers };
}

/**
 * 获取rate limit信息
 */
function getRateLimitInfo(headers: Headers) {
  const remaining = headers.get("x-ratelimit-remaining");
  const reset = headers.get("x-ratelimit-reset");
  return {
    remaining: remaining ? parseInt(remaining, 10) : 0,
    reset: reset ? parseInt(reset, 10) : 0,
  };
}

/**
 * 获取 GitHub 项目列表
 */
async function fetchProjects(): Promise<Project[]> {
  console.log(`正在获取 ${OWNER} 的项目列表...`);

  const { data: repos, headers } = await ghRequest<GitHubRepo[]>(
    `https://api.github.com/users/${OWNER}/repos?sort=pushed&direction=desc&per_page=100`
  );

  const projects = repos
    .filter((repo) => !repo.archived && !FEATURED_REPO_NAMES.has(repo.name.toLowerCase()))
    .sort((a, b) => b.stargazers_count - a.stargazers_count)
    .slice(0, TOP_COUNT)
    .map((repo) => ({
      name: repo.name,
      description: repo.description || "暂无描述",
      stargazers_count: repo.stargazers_count,
      language: repo.language || "Code",
      html_url: repo.html_url,
    }));

  console.log(`✓ 已获取 ${projects.length} 个项目`);

  // 更新rate limit信息
  if (!rateLimit) {
    rateLimit = getRateLimitInfo(headers);
  }

  return projects;
}

/**
 * 获取 GitHub 贡献数据
 */
async function fetchContributions(): Promise<ContributionRepo[]> {
  console.log(`正在获取 ${OWNER} 的开源贡献...`);

  // 获取 PR 列表
  const { data: searchResult, headers: searchHeaders } = await ghRequest<{ items: GitHubPullRequest[] }>(
    `https://api.github.com/search/issues?q=author:${OWNER}+type:pr+-user:${OWNER}&sort=created&order=desc&per_page=50`
  );

  // 更新rate limit信息（search API 有独立的 rate limit）
  if (!rateLimit) {
    rateLimit = getRateLimitInfo(searchHeaders);
  }

  const items = searchResult.items || [];

  // 按仓库分组
  const repoMap = new Map<string, GitHubPullRequest[]>();
  items.forEach((item) => {
    const repoUrl = item.repository_url;
    if (!repoMap.has(repoUrl)) {
      repoMap.set(repoUrl, []);
    }
    repoMap.get(repoUrl)!.push(item);
  });

  console.log(`在 ${repoMap.size} 个仓库中找到了 PR`);

  // 批量获取仓库信息
  const repoPromises = Array.from(repoMap.keys()).map(async (repoUrl) => {
    try {
      const { data: repoData } = await ghRequest<any>(repoUrl);
      return {
        repoUrl,
        stars: repoData.stargazers_count,
        fullName: repoData.full_name,
        description: repoData.description || "暂无描述",
      };
    } catch (e) {
      console.error(`获取仓库 ${repoUrl} 失败:`, e);
      return { repoUrl, stars: 0, fullName: "", description: "" };
    }
  });

  const repoInfos = await Promise.all(repoPromises);
  const repoStarsMap = new Map(repoInfos.map((r) => [r.repoUrl, r]));

  // 组合数据
  const contributionList: ContributionRepo[] = Array.from(repoMap.entries()).map(([repoUrl, prs]) => {
    const repoInfo = repoStarsMap.get(repoUrl);
    return {
      repo_name: repoUrl.split("/").pop() || "",
      repo_full_name: repoInfo?.fullName || repoUrl.replace("https://api.github.com/repos/", ""),
      repo_url: repoUrl.replace("api.github.com/repos", "github.com"),
      description: repoInfo?.description || "暂无描述",
      stars: repoInfo?.stars || 0,
      prs: prs.map((pr) => ({
        title: pr.title,
        html_url: pr.html_url,
        created_at: pr.created_at,
        state: pr.pull_request?.merged_at ? "MERGED" : pr.state === "open" ? "OPEN" : "CLOSED",
      })),
    };
  });

  const sorted = contributionList.sort((a, b) => b.stars - a.stars).slice(0, TOP_COUNT);
  console.log(`按 star 数排序，获取前 ${sorted.length} 个贡献仓库`);
  return sorted;
}

/**
 * 解码常见 XML 实体与数字字符实体
 */
function decodeXmlEntities(input: string): string {
  return input
    .replace(/&#(\d+);/g, (match, dec) => {
      const code = Number.parseInt(dec, 10);
      return Number.isInteger(code) && code >= 0 && code <= 0x10ffff
        ? String.fromCodePoint(code)
        : match;
    })
    .replace(/&#x([0-9a-fA-F]+);/g, (match, hex) => {
      const code = Number.parseInt(hex, 16);
      return Number.isInteger(code) && code >= 0 && code <= 0x10ffff
        ? String.fromCodePoint(code)
        : match;
    })
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/&apos;|&#39;/g, "'")
    .replace(/&nbsp;/g, " ")
    .replace(/&amp;/g, "&");
}

/**
 * 提取 XML 标签内容并兼容 CDATA
 */
function extractXmlTag(itemXml: string, tagName: string, stripMarkup = false): string {
  const match = itemXml.match(new RegExp(`<${tagName}(?:\\s[^>]*)?>([\\s\\S]*?)<\\/${tagName}>`, "i"));
  if (!match) return "";
  const unwrapped = match[1].replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g, "$1");
  const base = stripMarkup ? unwrapped.replace(/<[^>]+>/g, " ") : unwrapped;
  return decodeXmlEntities(base).trim();
}

/**
 * 清理正文摘要为单行纯文本
 */
function sanitizeSummary(raw: string): string {
  return raw.replace(/\s+/g, " ").trim();
}

/**
 * 格式化日期为北京时间 YYYY.MM.DD
 */
function formatShanghaiDate(date: Date): string {
  const parts = SHANGHAI_DATE_FORMATTER.formatToParts(date);
  const year = parts.find((part) => part.type === "year")?.value ?? "";
  const month = parts.find((part) => part.type === "month")?.value ?? "";
  const day = parts.find((part) => part.type === "day")?.value ?? "";
  return `${year}.${month}.${day}`;
}

/**
 * 解析博客 RSS XML 并按发布时间降序取最新 TOP_COUNT 篇
 */
function parseBlogRss(xml: string): BlogPostItem[] {
  const itemMatches = Array.from(xml.matchAll(/<item(?:\s[^>]*)?>([\s\S]*?)<\/item>/gi));
  const parsed: Array<BlogPostItem & { timestamp: number }> = [];

  for (const match of itemMatches) {
    const itemXml = match[1];
    const title = extractXmlTag(itemXml, "title").replace(/\s+/g, " ").trim();
    const url = extractXmlTag(itemXml, "link");
    const pubDate = extractXmlTag(itemXml, "pubDate");
    const description = extractXmlTag(itemXml, "description", true);
    const timestamp = Date.parse(pubDate);

    if (!title || !/^https?:\/\//i.test(url) || !Number.isFinite(timestamp)) {
      continue;
    }

    const publishedDate = new Date(timestamp);
    parsed.push({
      title,
      url,
      date: formatShanghaiDate(publishedDate),
      published_at: publishedDate.toISOString(),
      summary: sanitizeSummary(description),
      timestamp,
    });
  }

  return parsed
    .sort((a, b) => b.timestamp - a.timestamp)
    .slice(0, TOP_COUNT)
    .map(({ timestamp: _timestamp, ...post }) => post);
}

/**
 * 拉取博客 RSS，网络异常时回退到本地既有 posts.json
 */
async function fetchBlogPosts(): Promise<BlogPostItem[]> {
  console.log(`正在获取博客 RSS (${BLOG_RSS_URL})...`);
  const postsPath = path.join(OUT_DIR, "posts.json");

  try {
    const res = await fetch(BLOG_RSS_URL, {
      headers: {
        "User-Agent": `${OWNER}-homepage-bot`,
        "Cache-Control": "no-cache",
      },
      signal: AbortSignal.timeout(15000),
    });

    if (!res.ok) {
      throw new Error(`${res.status} ${res.statusText}`);
    }

    const xml = await res.text();
    const posts = parseBlogRss(xml);
    if (posts.length === 0) {
      throw new Error("RSS 未解析出有效文章条目");
    }

    console.log(`✓ 已获取 ${posts.length} 篇最新博客文章`);
    return posts;
  } catch (error) {
    console.warn("获取博客 RSS 失败，尝试读取本地 posts.json 兜底:", error);
    try {
      const cachedRaw = await readFile(postsPath, "utf-8");
      const cachedPosts = JSON.parse(cachedRaw) as unknown;
      if (Array.isArray(cachedPosts) && cachedPosts.length > 0) {
        console.warn(`✓ 已使用本地兜底 posts.json（共 ${cachedPosts.length} 篇）`);
        return cachedPosts.slice(0, TOP_COUNT) as BlogPostItem[];
      }
      throw new Error("本地兜底 posts.json 为空或格式无效");
    } catch (fallbackError) {
      throw new Error(
        `博客 RSS 获取失败且本地无可用兜底数据: ${error instanceof Error ? error.message : String(error)}; fallback=${fallbackError instanceof Error ? fallbackError.message : String(fallbackError)}`
      );
    }
  }
}

/**
 * 主函数
 */
async function main() {
  try {
    console.log("开始获取数据...");
    console.log(`输出目录: ${OUT_DIR}`);

    // 创建输出目录
    await mkdir(OUT_DIR, { recursive: true });

    // 并行加载所有数据
    const [projects, contributions, posts] = await Promise.all([
      fetchProjects(),
      fetchContributions(),
      fetchBlogPosts(),
    ]);

    // 保存数据到 JSON 文件
    const projectsPath = path.join(OUT_DIR, "projects.json");
    const contributionsPath = path.join(OUT_DIR, "contributions.json");
    const postsPath = path.join(OUT_DIR, "posts.json");
    const metaPath = path.join(OUT_DIR, "meta.json");

    await writeFile(projectsPath, JSON.stringify(projects, null, 2), "utf-8");
    console.log(`✓ 项目列表已保存到 ${projectsPath}`);

    await writeFile(contributionsPath, JSON.stringify(contributions, null, 2), "utf-8");
    console.log(`✓ 贡献列表已保存到 ${contributionsPath}`);

    await writeFile(postsPath, JSON.stringify(posts, null, 2), "utf-8");
    console.log(`✓ 博客文章列表已保存到 ${postsPath}`);

    await writeFile(metaPath, JSON.stringify({
      generated_at: new Date().toISOString(),
      source: "github-actions",
      ...(rateLimit ? { rate_limit: rateLimit } : {}),
    }, null, 2), "utf-8");
    console.log(`✓ 元数据已保存到 ${metaPath}`);

    console.log("\n✅ 数据获取完成！");
    console.log(`   - ${projects.length} 个项目`);
    console.log(`   - ${contributions.length} 个贡献仓库`);
    console.log(`   - ${posts.length} 篇博客文章`);
  } catch (error) {
    console.error("\n❌ 数据获取失败:", error);
    process.exit(1);
  }
}

// 运行主函数
main();
