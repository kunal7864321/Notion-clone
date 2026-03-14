export const STORAGE_KEY = "momentum-workspace";
export const THEME_KEY = "momentum-theme";

const createBlock = (type, content, checked) => ({
  id: crypto.randomUUID(),
  type,
  content,
  checked,
});

const starterPages = () => [
  {
    id: crypto.randomUUID(),
    title: "Launch Plan",
    icon: "🚀",
    updatedAt: new Date().toISOString(),
    blocks: [
      createBlock("heading", "Ship a focused first release"),
      createBlock("text", "Use **Momentum Workspace** to collect ideas, shape projects, and keep execution tidy."),
      createBlock("bullet", "Refine the onboarding flow"),
      createBlock("bullet", "Prepare portfolio case study"),
      createBlock("checklist", "Polish mobile navigation", true),
      createBlock("code", "const releaseTarget = 'Friday 5 PM';"),
    ],
  },
  {
    id: crypto.randomUUID(),
    title: "Weekly Review",
    icon: "🧠",
    updatedAt: new Date().toISOString(),
    blocks: [
      createBlock("heading", "What worked well"),
      createBlock("text", "The new layout created a calmer writing surface and clearer page hierarchy."),
      createBlock("checklist", "Capture wins before planning the next sprint", false),
    ],
  },
];

export const defaultData = () => {
  const pages = starterPages();

  return {
    pages,
    activePageId: pages[0].id,
    theme: "light",
  };
};

export const blockTypeLabels = {
  text: "Text",
  heading: "Heading",
  checklist: "Checklist",
  code: "Code",
  bullet: "Bullet",
};
