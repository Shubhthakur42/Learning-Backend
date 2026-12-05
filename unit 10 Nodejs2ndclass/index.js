import { readFile ,writeFile} from 'fs/promises';

const filePath=new URL('./index.html',import.meta.url);
let content=await readFile(filePath, {encoding:'utf-8'});

const data={
  name:"Shubham kumar",
  company:"Google",
  age:25, 
}

for(const [key,value] of Object.entries(data)){
  content=content.replace(`{{${key}}}`,value);
}
console.log(content);

await writeFile(new URL('./newindex.html',import.meta.url),content);