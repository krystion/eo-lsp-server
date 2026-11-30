import { getParserErrors } from "../src/parser";

const cases: string[] = [
    "[] > app\n  f > @\n    x.y > z\n",
    "[] > app\n  f > @\n    x.y >> z\n",
    "[] > app\n  f > @\n    x.y >>\n",
    "[] > app\n  f > @\n    g 1 >> z\n",
    "[] > app\n  f > @\n    42 >>!\n",
    "[] > app\n  f > @\n    if. >> z\n      a\n      b\n",
    "[] > app\n  f > @\n    if. > z\n      a\n      b\n",
    "[] > app\n  f > @\n    g >> z\n      a\n",
    "[] > app\n  f > @\n    \"%d\".printf >>!\n      * x\n",
    "[] > app\n  f > @\n    x.y:a >> z\n",
    "[] > app\n  f > @\n    x.y:a > z\n",
    "[] > app\n  f > @\n    g:a >> z\n      b\n",
    "[] > app\n  f > @\n    (g 1):a >> z\n",
    "[] > app\n  f >> x\n    a\n  .g > @\n",
    "[] > app\n  f > x\n    a\n  .g > @\n",
    "[] > app\n  x >>\n  .g > @\n",
    "[] > app\n  x > y\n  .g > @\n",
    "[] > app\n  if. >> r\n    a\n    b\n  .g > @\n",
    "[] > app\n  seq * > @\n    if. >> chunk!\n      a\n      b\n",
    "[] > app\n  f > @\n    [x] >> z\n      x > @\n",
    "[] > app\n  f > @\n    [x] (x > @) >> z\n",
    "[] > app\n  f > @\n    g\n      h 1 >> z\n"
];

test("snippets", () => {
    const out = cases.map((c, i) => {
        const errs: any[] = getParserErrors(c);
        return `Q${i} ${errs.length === 0 ? "OK " : "ERR"} ${JSON.stringify(c)} ${errs.length ? errs[0].line + ":" + errs[0].column + " " + String(errs[0].msg).slice(0, 70) : ""}`;
    });
    console.log(out.join("\n"));
    expect(true).toBe(true);
});
