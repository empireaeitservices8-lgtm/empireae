import fs from "node:fs";
import path from "node:path";
import type { Metadata } from "next";
import TeamParallaxScene, { type TeamMember } from "./TeamParallaxScene";

export const metadata: Metadata = {
  title: "Team | Empire",
  description:
    "Meet the Empire team in an interactive Three.js Parallax Barrier 3D bubble experience.",
};

const IMAGE_EXTENSIONS = new Set([".jpg", ".jpeg", ".png", ".webp", ".avif"]);

function formatMemberName(filename: string): string {
  const base = path.parse(filename).name;
  return base
    .replace(/[-_]+/g, " ")
    .replace(/\b\w/g, (char) => char.toUpperCase());
}

function getTeamMembers(): TeamMember[] {
  const photoDir = path.join(process.cwd(), "public", "PHOTO-ONE");
  if (!fs.existsSync(photoDir)) {
    return [];
  }

  const entries = fs.readdirSync(photoDir, { withFileTypes: true });
  return entries
    .filter((entry) => {
      if (!entry.isFile()) return false;
      const ext = path.extname(entry.name).toLowerCase();
      return IMAGE_EXTENSIONS.has(ext);
    })
    .sort((a, b) => a.name.localeCompare(b.name))
    .map((entry, index) => ({
      id: `${index}-${entry.name}`,
      name: formatMemberName(entry.name),
      src: `/PHOTO-ONE/${encodeURIComponent(entry.name)}`,
      filename: entry.name,
    }));
}

export default function TeamPage() {
  const members = getTeamMembers();

  return <TeamParallaxScene members={members} />;
}
