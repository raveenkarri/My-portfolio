import fs from "fs";
import path from "path";
import { NextResponse } from "next/server";
import { isCloudinaryConfigured, uploadBufferToCloudinary } from "@/lib/cloudinary";
import { getAuthenticatedUserFromRequest } from "@/lib/api/auth/routeAuth";

const uploadDir = path.join(process.cwd(), "public", "uploads");

if (!fs.existsSync(uploadDir)) {
  fs.mkdirSync(uploadDir, { recursive: true });
}

const allowedMimeTypes = new Set(["image/jpeg", "image/png", "image/webp", "image/jpg"]);
const maxFileSize = 2 * 1024 * 1024;

function sanitizeFileName(name) {
  const extension = path.extname(name).toLowerCase();
  const baseName = path.basename(name, extension).replace(/[^a-zA-Z0-9_-]/g, "");
  return `${Date.now()}-${baseName || "upload"}${extension}`;
}

export async function POST(request) {
  const user = await getAuthenticatedUserFromRequest(request);

  if (!user) {
    return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
  }

  try {
    const formData = await request.formData();
    const file = formData.get("file");

    if (!file || typeof file === "string") {
      return NextResponse.json({ message: "No file uploaded" }, { status: 400 });
    }

    if (!allowedMimeTypes.has(file.type)) {
      return NextResponse.json({ message: "Only .jpg, .jpeg, .png and .webp are allowed" }, { status: 400 });
    }

    if (file.size > maxFileSize) {
      return NextResponse.json({ message: "File is too large. Max size is 2MB" }, { status: 400 });
    }

    const bytes = await file.arrayBuffer();
    const fileBuffer = Buffer.from(bytes);

    if (isCloudinaryConfigured()) {
      const result = await uploadBufferToCloudinary(fileBuffer);
      return NextResponse.json({ filePath: result.secure_url, storage: "cloudinary" }, { status: 200 });
    }

    const fileName = sanitizeFileName(file.name || "upload.jpg");
    const filePath = path.join(uploadDir, fileName);
    fs.writeFileSync(filePath, fileBuffer);

    return NextResponse.json({ filePath: `/uploads/${fileName}`, storage: "local" }, { status: 200 });
  } catch (error) {
    return NextResponse.json({ message: error.message || "Upload failed" }, { status: 500 });
  }
}
