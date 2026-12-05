const {Telegraf}=require('telegraf')
require('dotenv').config();
const { message } = require("telegraf/filters")

const linearSearch=`function linerSearch(arr,x){
    for(let i=0;i<arr.length;i++){
      if(arr[i]==x) return i;
    }
    return undefined;
}
`

try{
  const bot=new Telegraf(process.env.telegram_token)
bot.start((ctx)=>ctx.reply('Welcome to Shubham Bot'))
bot.on(message('sticker'),(ctx)=>ctx.reply('😍'))
bot.hears('hi',(ctx)=>ctx.reply('Hey there'))
// custom message reply
bot.hears("Hello I need help",(ctx)=>ctx.reply("Hello sir how can i help you")) // for normal text
bot.command('linearSearch',(ctx)=>ctx.reply(linearSearch))
bot.on(message('text'),(ctx)=> ctx.reply("I don\'t understand humans language"))
bot.launch()
}
catch(err){
  console.log("Unexpected command");
}
