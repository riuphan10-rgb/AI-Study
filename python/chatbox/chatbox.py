import os # 导入 os 模块，用于获取环境变量
from dotenv import load_dotenv # 导入 load_dotenv 函数，用于加载环境变量
from openai import OpenAI # 专门用来连接 LLM 的库
load_dotenv() # 从 .env 文件中读取内容
import streamlit as st # 专门用来创建 Web 应用的库

client = OpenAI(
    api_key=os.getenv("API_KEY"),
    base_url=os.getenv("API_URL"),
)

response = client.chat.completions.create(
    model="deepseek-v4-flash",
    messages=[  #用户的问题
        {"role": "system", "content": "You are a helpful assistant"},
        {"role": "user", "content": "用三句话解释什么是人工智能"},
    ],
    # stream=False,
    # reasoning_effort="high",
    # extra_body={"thinking": {"type": "enabled"}}
)

print(response.choices[0].message.content)
