import configPromise from "../payload.config.ts";
import { generateTypes } from "payload/node";

const config = await configPromise;
await generateTypes(config);

console.log("Generated payload types.");
