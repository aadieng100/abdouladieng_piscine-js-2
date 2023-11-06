import { readdir } from 'node:fs/promises';

let arg = process.argv[2] || process.cwd()
await readdir(arg)
.then(files => console.log(files.length))
.catch(err => console.log(err))
