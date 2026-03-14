export const blocksToMarkdown = (blocks) =>
  blocks
    .map((block) => {
      switch (block.type) {
        case "heading":
          return `## ${block.content}`;
        case "checklist":
          return `- [${block.checked ? "x" : " "}] ${block.content}`;
        case "code":
          return `\`\`\`ts\n${block.content}\n\`\`\``;
        case "bullet":
          return `- ${block.content}`;
        case "text":
        default:
          return block.content;
      }
    })
    .join("\n\n");
