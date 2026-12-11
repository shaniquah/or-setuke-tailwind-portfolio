import { linkedinArticles, linkedinPosts } from "./profile";

function article(id: string) {
  const entry = linkedinArticles.find(item => item.id === id);
  if (!entry) throw new Error("Unknown editorial article: " + id);
  return entry;
}
function post(id: string) {
  const entry = linkedinPosts.find(item => item.id === id);
  if (!entry) throw new Error("Unknown editorial post: " + id);
  return entry;
}
export const catalogue = [
  { id: "human-bottleneck", edition: "Volume 02 · Latest edition", title: "The Human Bottleneck in Agentic Engineering", description: "AI-assisted engineering, review capacity and human judgment.", href: "https://www.linkedin.com/pulse/human-bottleneck-agentic-engineering-otshepeng-setuke-6hf1f", announcement: "https://lnkd.in/p/dcV2cuQa", posts: [] },
  { id: "hackathon-judge", edition: "Special edition · Editor’s spotlight", title: article("hackathon-judge").title, description: "Lessons from evaluating other builders at the Credify3 System Thinking Challenge.", href: article("hackathon-judge").href, announcement: post("hackathon-special-edition").href, posts: [post("hackathon-special-edition")] },
  { id: "beyond-the-code", edition: "Volume 01", title: article("beyond-the-code").title, description: "What building real products has taught me about engineering in the age of AI.", href: article("beyond-the-code").href, announcement: post("software-diaries-volume-one").href, posts: [post("software-diaries-volume-one")] },
  { id: "qa-automation", edition: "Archived technical insight", title: post("qa-automation").title, description: "Practical lessons from getting started with automated browser testing.", href: post("qa-automation").href, announcement: null, posts: [post("qa-automation")] },
  { id: "credify3-system-thinking", edition: "Professional recognition · Credify", title: post("credify3-system-thinking").title, description: "Independent recognition of the judging panel for the Credify3 System Thinking Challenge.", href: post("credify3-system-thinking").href, announcement: null, posts: [post("credify3-system-thinking")] },
] as const;
