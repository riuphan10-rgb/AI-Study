import { log } from 'console'
import dotenv from 'dotenv'
import path from 'path' //node内部封装好的路径模块
import { fileURLToPath } from 'url' //将url转换为路径
import {createCrawl,createCrawlOpenAI} from 'x-crawl'
import fs from 'fs'//文件系统模块,用于读写文件
dotenv.config(
    {
        path: path.join(
            path.dirname(fileURLToPath(import.meta.url)),
            '..',     //上一级目录
             './.env.local'
            )//将当前文件的路径转换为绝对路径
        //两个点表示上一级目录的.env.local，../../表示上上一级目录的.env.local
    }
)


const apiKey = process.env.OPENAI_API_KEY//获取环境变量中的OPENAI_API_KEY
const baseURL = process.env.OPENAI_API_BASE//获取环境变量中的OPENAI_API_BASE
const model = process.env.OPENAI_API_MODEL//获取环境变量中的OPENAI_API_MODEL
//创建爬虫应用（内置了 puppeteer 浏览器，可以打开网页）
const ctawlApp = createCrawl()

async function main(){
    const url = 'https://juejin.cn/hot/articles'
    const limit = 50

    console.log(`打开页面: ${url}`);

    //用内置的puppeteer 浏览器打开页面
    const res = await ctawlApp.crawlPage(url)
    const {page,browser} = res.data //同时声明两个变量，page是页面对象，browser是浏览器对象
    
    //等待页面加载完成
    await page.waitForSelector('.article-item-link',{timeout:20000})//等待20秒

    //提取整个文章列表的html （后续交给ai解析）
    const targetHTML = await page.$eval('.hot-list',(el)=>el.outerHTML)//eval:将页面元素转换为字符串
    // console.log(targetHTML);

    //AI解析targetHTML，提取结构
    if (apiKey){
        const crawlOpenAIAPP = createCrawlOpenAI({//创建openai应用
            clientOptions:{apiKey,baseURL},
            defaultModel:{chatModel:model}
        })

        //让ai提取数据
        const aiResult = await crawlOpenAIAPP.parseElements(
            targetHTML,
            `这是掘金文章热榜列表，需要获取每条文章的以下信息。使用括号内的英文作为属性名：
        - 排名(rank)
        - 标题(title)
        - 文章链接(url)，需要补全为 https://juejin.cn/xxx
        - 作者名称(author)
        - 作者链接(author_url)，需要补全为 https://juejin.cn/xxx
        - 热度值(heat)
        - 浏览量(views)
        - 互动数(interactions)
        - 收藏数(collections)` //第二个参数是提示词
        )

        // console.log(aiResult);
        await browser.close()//关闭内置浏览器

        //数据本地保存
        fs.writeFileSync(`juejin_hot_${Date.now()}.json`,JSON.stringify(aiResult),'utf-8')
        //writeFileSync:同步写入文件，参数1是文件路径，参数2是写入的内容，参数3是编码格式
        //JSON.stringify(aiResult)://将对象转换为字符串
        console.log(`文件已保存`);

    }
}

main()