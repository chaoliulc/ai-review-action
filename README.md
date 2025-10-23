# AI Code Review GitHub Action

这是一个GitHub Action，可以使用AI自动审查Pull Request中的代码变更，并提供有价值的反馈。

## 功能

- 自动审查PR中的代码变更
- 针对每个文件提供详细的代码审查评论
- 提供整体PR的总结评论
- 支持排除特定类型的文件
- 可配置使用不同的OpenAI模型

## 使用方法

### 基本配置

在你的GitHub仓库中创建`.github/workflows/ai-review.yml`文件：

```yaml
name: AI Code Review

on:
  pull_request:
    types: [opened, synchronize]

jobs:
  review:
    runs-on: ubuntu-latest
    steps:
      - name: AI Code Review
        uses: your-username/ai-review-action@v1
        with:
          github_token: ${{ secrets.GITHUB_TOKEN }}
          openai_api_key: ${{ secrets.OPENAI_API_KEY }}
```

### 高级配置

你可以自定义以下参数：

```yaml
name: AI Code Review

on:
  pull_request:
    types: [opened, synchronize]

jobs:
  review:
    runs-on: ubuntu-latest
    steps:
      - name: AI Code Review
        uses: your-username/ai-review-action@v1
        with:
          github_token: ${{ secrets.GITHUB_TOKEN }}
          openai_api_key: ${{ secrets.OPENAI_API_KEY }}
          model: gpt-4-turbo  # 可选，默认为 gpt-4
          max_files: 20       # 可选，默认为 10
          exclude_patterns: "*.md,*.txt,package-lock.json,yarn.lock,*.svg,*.png"  # 可选
```

## 输入参数

| 参数名 | 描述 | 必填 | 默认值 |
|--------|------|------|--------|
| `github_token` | GitHub token用于API访问 | 是 | - |
| `openai_api_key` | OpenAI API密钥 | 是 | - |
| `model` | 使用的OpenAI模型 | 否 | `gpt-4` |
| `max_files` | 最多审查的文件数量 | 否 | `10` |
| `exclude_patterns` | 排除的文件模式（逗号分隔） | 否 | `*.md,*.txt,package-lock.json,yarn.lock` |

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