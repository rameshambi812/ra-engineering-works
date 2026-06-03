import fs from "node:fs/promises";
import path from "node:path";

const dataDirectory = process.env.DATA_DIR || path.join(process.cwd(), "data");
const inquiriesFile = path.join(dataDirectory, "inquiries.json");

async function ensureStore() {
  await fs.mkdir(dataDirectory, { recursive: true });

  try {
    await fs.access(inquiriesFile);
  } catch {
    await fs.writeFile(inquiriesFile, "[]", "utf8");
  }
}

export async function readInquiries() {
  await ensureStore();
  const raw = await fs.readFile(inquiriesFile, "utf8");
  return JSON.parse(raw);
}

export async function addInquiry(inquiry) {
  const inquiries = await readInquiries();
  inquiries.unshift(inquiry);
  await fs.writeFile(inquiriesFile, JSON.stringify(inquiries, null, 2), "utf8");
  return inquiry;
}

export function getStorageLocation() {
  return inquiriesFile;
}
