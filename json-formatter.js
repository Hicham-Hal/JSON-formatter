import fs from 'fs'
import path, { basename } from 'path'
import util from 'util'
import { argv } from 'process'

const handleError = (message) => {
    console.error(`error: ${message}`)
    process.exit(1)
}

const providedPath = argv[2]
if(!providedPath){
    handleError(`please provide a JSON file path`)
}

const resolvedPath = path.resolve(providedPath)
const main = async() => {
    try{
        const data = await fs.promises.readFile(resolvedPath, 'utf8')        
        let parsedData
        try{
            parsedData = JSON.parse(data)
        }catch{
            handleError(`invalid JSON in file: ${basename(resolvedPath)}`)
        }
        console.log(JSON.stringify(parsedData, null, 2))
    }catch{
        handleError(`could not read file: ${basename(resolvedPath)}`)
        return
    }
}

main()