import { Buffer } from 'node:buffer';
import { readFile, readdir, writeFile } from 'node:fs';
import fs from 'fs/promises'


let args = process.argv.slice(2)



try {
    if (args[1] === 'decode') {
        let file = await fs.readFile(args[0], 'utf-8')
        let dec = Buffer.from(file, 'base64').toString('utf8')
        let fileName = args[2] || 'clear.txt'
        await fs.writeFile(fileName, dec)
    }
    if (args[1] === 'encode') {
        let file = await fs.readFile(args[0], 'utf-8')
        let enc = Buffer.from(file, 'utf8').toString('base64')
        let fileName = args[2] || 'cypher.txt'
        await fs.writeFile(fileName, enc)
    }
} catch (err) { console.log(err) }


