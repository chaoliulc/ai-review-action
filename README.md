# AI Code Review GitHub Action

这是一个GitHub Action，可以使用AI自动审查Pull Request中的代码变更，并提供有价值的反馈。

## 功能

- 自动审查PR中的代码变更
- 针对每个文件提供详细的代码审查评论
- 提供整体PR的总结评论
- 可配置使用不同的AI模型

## 使用方法

### 基本配置

在你的GitHub仓库中创建`.github/workflows/ai-review.yml`文件：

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

## 安全注意事项

- 确保将你的OpenAI API密钥存储在GitHub仓库的Secrets中
- 此Action需要`GITHUB_TOKEN`权限来读取PR内容和发布评论

## 本地开发

```bash
# 安装依赖
npm install

# 构建
npm run build

# 测试
npm test
```

## 许可证

MIT