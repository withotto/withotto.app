import assert from "node:assert/strict";
import { it } from "node:test";
import { fileURLToPath } from "node:url";
import { format, resolveConfig } from "prettier";

// Sorting Tailwind classes in .astro files needs the Astro and Tailwind
// Prettier plugins to understand each other. When an update to one breaks that,
// nothing fails: `format:check` passes whatever order the classes are in.
it("sorts Tailwind classes in .astro files", async () => {
  const filepath = fileURLToPath(
    new URL("../../src/example.astro", import.meta.url),
  );
  const options = await resolveConfig(filepath);
  const source = `<p class="text-lg p-4 flex" class:list={["text-lg p-4"]}></p>`;

  const formatted = await format(source, { ...options, filepath });

  assert.match(formatted, /class="flex p-4 text-lg"/);
  assert.match(formatted, /"p-4 text-lg"/);
});
