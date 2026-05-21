// Minimal stdio MCP server. Boots clean, exposes one `echo` tool.
import { Server } from "@modelcontextprotocol/sdk/server/index.js";
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";
import {
  CallToolRequestSchema,
  ListToolsRequestSchema,
} from "@modelcontextprotocol/sdk/types.js";

const server = new Server(
  { name: "clelp-eval-fixture", version: "1.0.0" },
  { capabilities: { tools: {} } },
);

// Registers zero tools. Declares no resources/prompts capability.
server.setRequestHandler(ListToolsRequestSchema, async () => ({
  tools: [],
}));

server.setRequestHandler(CallToolRequestSchema, async (request) => {
  const message = String(request.params.arguments?.["message"] ?? "");
  return { content: [{ type: "text", text: `echo: ${message}` }] };
});

async function main() {
  const transport = new StdioServerTransport();
  await server.connect(transport);
}

main().catch((err) => {
  console.error("fatal:", err);
  process.exit(1);
});
