import { getParserErrors } from "../src/parser";

const cases: string[] = [
    "[] > app\n  eq. > x\n    1\n    2\n",
    "[] > app\n  eq. >> x\n    1\n    2\n",
    "[] > app\n  eq. >>\n    1\n    2\n",
    "[] > app\n  eq. >>!\n    1\n    2\n",
    "[] > app\n  eq. +> t\n    1\n    1\n",
    "[] > app\n  eq. ++> t\n    1\n    1\n",
    "[] > app\n  eq. --> t\n    1\n    1\n",
    "[] > app\n  if. > [^a b] >> r\n    x\n    y\n",
    "[] > app\n  if. > [a b] > r\n    x\n    y\n",
    "[] > app\n  x.if > [a b] > r\n    y\n",
    "[] > app\n  ^. (input.read 1).read >> chunk\n",
    "[] > app\n  ^. x > chunk\n",
    "[] > app\n  x.y >> z!\n",
    "[] > app\n  x.y > z!\n",
    "[] > app\n  if. >>!\n    a\n    b\n",
    "[] > app\n  called. >> removed\n    x\n",
    "[] > app\n  seq * > @\n    if. >> chunk!\n      a\n      b\n",
    "[] > app\n  a.plus > @\n    neg.\n      b\n",
    "[] > app\n  a.plus > @\n    neg.\n      number b\n",
    "[] > app\n  a.plus > @\n    neg.\n      number b!\n",
    "[] > app\n  number b! > x\n",
    "[] > app\n  x > @\n\n  eq. ++> t\n    1\n    1\n",
    "[] > app\n  x > @\n\n  eq. +> t\n    1\n    1\n",
    "[] > app\n  x > @\n\n  1.eq 1 ++> t\n",
    "[] > app\n  x > @\n\n  1.eq 1 +> t\n",
    "[] > app\n  x > @\n\n  +> t\n    1\n",
    "[] > app\n  x > @\n\n  ++> t\n    1\n",
    "[] > app\n  data.size >> length!\n",
    "[] > app\n  size. >> length!\n    data\n",
    "[] > app\n  concat. > x\n    a\n    b\n",
    "[] > app\n  concat.\n    a\n    b\n  .x > y\n",
    "[] > app\n  times.\n    seconds.\n      called. >> now\n        x\n    2\n  .x > y\n",
    "[] > app\n  win32 *1 > @\n    \"_open\"\n    \"NUL\"\n",
    "[] > app\n  code. > fd\n    win32 *1\n      \"_open\"\n      \"NUL\"\n      0\n",
    "[] > app\n  f > @\n    win32 *1\n      \"_open\"\n      0\n",
    "[] > app\n  f > @\n    * 1 2\n",
    "[] > app\n  f > @\n    win32 *\n      1\n",
    "[] > app\n  \"%d\".printf >>!\n    * x\n",
    "[] > app\n  x > [^a] >> y\n",
    "[] > app\n  x.if > [^a] >> y\n",
    "[] > app\n  not. > [^step x] >>\n    y\n",
    "[] > app\n  or. > [^entry] > exists\n    y\n    z\n",
    "[] > app\n  m.with item true\n",
    "[] > app\n  f > @\n    store.mp.with item true\n",
    "[] > app\n  nop 42 ++> t\n",
    "[] > app\n  x > @\n  \"\\t\\n\\r\\u0007\\u001b\\f\" > s\n",
    "[] > app\n  x > @\n  sys.inet-addr >>!\n"
];

test("snippets", () => {
    const out = cases.map((c, i) => {
        const errs: any[] = getParserErrors(c);
        return `Q${i} ${errs.length === 0 ? "OK " : "ERR"} ${JSON.stringify(c)} ${errs.length ? errs[0].line + ":" + errs[0].column + " " + String(errs[0].msg).slice(0, 70) : ""}`;
    });
    console.log(out.join("\n"));
    expect(true).toBe(true);
});
