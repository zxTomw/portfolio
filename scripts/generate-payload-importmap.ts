import configPromise from "../payload.config.ts";
import { generateImportMap } from "payload";

const config = await configPromise;
await generateImportMap(config);

console.log("Generated payload import map.");
