import { getAllPosts, groupPostsByYearMonth } from "@/lib/content"
import fs from "fs"

const archive = groupPostsByYearMonth(getAllPosts())
fs.writeFileSync("public/archive.json", JSON.stringify(archive, null, 2))
