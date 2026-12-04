const { mkdirSync, writeFileSync } = await import("node:fs");
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output"; mkdirSync(outDir, { recursive: true }); writeFileSync(outDir + "/entry.txt", "Your lucky number is 3am: when you'll check the chart, buy the dip, and meet the dip's whole family.");
