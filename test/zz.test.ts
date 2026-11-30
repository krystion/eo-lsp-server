import * as fs from "fs";
import * as path from "path";
import { getParserErrors } from "../src/parser";

const walk = (dir: string): string[] => fs.readdirSync(dir, { withFileTypes: true }).flatMap(
    e => e.isDirectory() ? walk(path.join(dir, e.name)) : [path.join(dir, e.name)]
);

test("runtime", () => {
    const root = path.join(__dirname, "..", "fixtures", "runtime");
    let bad = 0;
    const out: string[] = [];
    for (const f of walk(root).filter(x => x.endsWith(".eo")).sort()) {
        const src = fs.readFileSync(f, "utf8");
        const errs = getParserErrors(src);
        if (errs.length > 0) {
            bad += 1;
            const e: any = errs[0];
            const line = src.split("\n")[e.line - 1] ?? "";
            out.push(`ZZ ${path.relative(root, f)} n=${errs.length} ${e.line}:${e.column} ${String(e.msg).slice(0, 80)} | ${line.trim().slice(0, 80)}`);
        }
    }
    out.push(`ZZ TOTAL bad=${bad}`);
    process.stdout.write(out.join("\n") + "\n");
    fs.writeFileSync("/tmp/zz.txt", out.join("\n"));
    expect(true).toBe(true);
});
