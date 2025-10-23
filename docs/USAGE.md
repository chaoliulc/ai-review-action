# AI代码审查GitHub Action使用指南

本文档提供了关于如何在你的GitHub仓库中设置和使用AI代码审查GitHub Action的详细说明。

## 前提条件

1. 一个GitHub仓库
2. OpenAI API密钥（用于AI代码审查）

## 基本设置

### 步骤1：添加GitHub Secrets

首先，你需要在GitHub仓库中添加必要的secrets：

1. 打开你的GitHub仓库
2. 点击 "Settings" > "Secrets and variables" > "Actions"
3. 点击 "New repository secret"
4. 添加以下secret：
   - 名称：`LLM_PROVIDER_API_KEY`
   - 值：你的ai提供方密钥(如: deepseek密钥)

   - 名称：`LLM_PROVIDER`
   - 值：你的ai提供方，如: deepseek

   - 名称：`PING_AI_REVIEWER_API_URL`
   - 值：review api 地址

### 步骤2：创建工作流程文件

在你的仓库中创建`.github/workflows/ai-review.yml`文件，内容如下：

```yaml
name: AI Code Review

on:
  pull_request:
  workflow_dispatch:

jobs:
  review:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with:
          node-version: 20
      - uses: chaoliulc/ai-review-action@v1.1
        with:
          api_url: ${{ secrets.PING_AI_REVIEWER_API_URL }}
          llm_provider_api_key: ${{ secrets.LLM_PROVIDER_API_KEY }}
          llm_provider: ${{ secrets.LLM_PROVIDER }}
          token: ${{ secrets.GITHUB_TOKEN }}
```


## 审查结果

当Action运行完成后，它会：

1. 在每个修改的文件上添加代码审查评论
2. 在PR上添加一个总结评论，提供整体反馈

## 故障排除

如果你遇到问题，请检查：

1. 确保你的OpenAI API密钥有效且有足够的额度
2. 检查GitHub Action的日志以获取详细的错误信息
3. 确保你的PR包含代码变更（不是仅包含被排除的文件类型）

## 贡献

欢迎提交问题和拉取请求！