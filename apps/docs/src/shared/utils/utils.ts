import fs from "fs/promises";
import path from "path";

export interface Route {
  name: string;
  path: string;
  children?: Omit<Route, "children">[];
}

export async function getComponentRoutes(): Promise<Route[]> {
  const componentsDir = path.join(process.cwd(), "src/app/");
  const routes: Route[] = [];

  try {
    const topLevelEntries = await fs.readdir(componentsDir, { withFileTypes: true });

    for (const entry of topLevelEntries) {
      // Ignore Next.js special directories and files
      if (entry.isDirectory() && !entry.name.startsWith("(") && !entry.name.startsWith("_") && entry.name !== "api") {
        const topLevelPath = path.join(componentsDir, entry.name);
        const subEntries = await fs.readdir(topLevelPath, { withFileTypes: true });

        const children = subEntries
          .filter(subEntry => subEntry.isDirectory())
          .map(subEntry => ({
            name: subEntry.name,
            path: `/${entry.name}/${subEntry.name}`,
          }));

        const hasTopLevelPage = subEntries.some(e => e.name === 'page.tsx' || e.name === 'page.js');

        if (children.length > 0) {
          // This is a parent menu
          routes.push({
            name: entry.name,
            path: `/${entry.name}`,
            children: children,
          });
        } else if (hasTopLevelPage) {
          // This is a top-level link
          routes.push({
            name: entry.name,
            path: `/${entry.name}`,
          });
        }
      }
    }
    return routes;
  } catch (error) {
    console.warn("Failed to read component routes:", error);
    return [];
  }
}
