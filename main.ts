const { mkdirSync: mkDir, writeFileSync: putFile } = await import("node:fs"); const forecast: string = "This week, Mercury retrogrades straight into your approvals: you'll sign first and read the contract in the post-mortem.";
const outFolder: string = process.env.MAKEFUN_OUTPUT_DIR ?? "/output"; mkDir(outFolder, { recursive: true }); putFile(`${outFolder}/entry.txt`, forecast);
