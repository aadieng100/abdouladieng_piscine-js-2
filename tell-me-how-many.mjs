import { readdir } from 'node:fs/promises';

let args = process.argv
if (args.length > 2) {
    try {
        const files = await readdir(args[2]);
        console.log(files.length);
      } catch (err) {
        console.error(err);
      } 
}else{
    try {
        const files = await readdir(process.cwd());
        console.log(files.length);
      } catch (err) {
        console.error(err);
      } 
}
