
import express from "express";
import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { StreamableHTTPServerTransport } from "@modelcontextprotocol/sdk/server/streamableHttp.js";
import { createMcpExpressApp } from "@modelcontextprotocol/sdk/server/express.js";
import { z } from "zod";

const server = new McpServer({
  name: "vxe07-youtube-automation",
  version: "1.0.0"
});

server.registerTool(
  "generate_youtube_seo",
  {
    description: "Generate YouTube title, description and tags",
    inputSchema: {
      topic: z.string().min(1)
    }
  },
  async ({ topic }) => {
    return {
      content: [{
        type: "text",
        text: `Create a YouTube SEO package for: ${topic}\nInclude an engaging title, description and relevant tags.`
      }]
    };
  }
);

const app = createMcpExpressApp();

app.post("/mcp", async (req, res) => {
  const transport = new StreamableHTTPServerTransport({
    sessionIdGenerator: undefined
  });

  await server.connect(transport);
  await transport.handleRequest(req, res, req.body);
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`VXE 07 MCP running on port ${PORT}`);
});
