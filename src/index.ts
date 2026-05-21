/**
 * vector-retriever-hub - Knowledge-grounded QA pipeline with incremental indexing and relevance feedback loops powered by Xiaomi MiMo.
 */
import { MiMoClient } from "./client";
import { Retriever } from "./retriever";
import { loadConfig } from "./config";

async function main(): Promise<void> {
    const config = loadConfig("config.yaml");
    const client = new MiMoClient({
        model: config.model,
        apiKey: config.apiKey,
    });

    const engine = new Retriever(client);
    const result = await engine.run({ topic: "MiMo capabilities" });

    console.log("Completed:", JSON.stringify(result, null, 2));
}

main().catch((err) => {
    console.error("fatal:", err);
    process.exit(1);
});
