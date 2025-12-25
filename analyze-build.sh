#!/bin/bash

# AI宠物商店构建分析脚本

echo "🚀 开始构建分析..."

# 清理构建目录
rm -rf dist

# 执行构建
echo "📦 执行构建..."
pnpm build

# 包大小分析
echo "📊 分析包大小..."
if [ -f "dist/js/" ]; then
  echo "主要JS包:"
  ls -lah dist/js/*.js | awk '{print $5, $9}'
  
  echo "Gzip压缩后大小:"
  gzip-size dist/js/*.js
fi

# 图片优化检查
echo "🖼️ 检查图片优化..."
find dist/assets -name "*.png" -o -name "*.jpg" -o -name "*.webp" | while read file; do
  size=$(stat -f%z "$file" 2>/dev/null || stat -c%s "$file")
  if [ $size -gt 100000 ]; then
    echo "⚠️  大图片警告: $file ($(echo "scale=2; $size/1024/1024" | bc)MB)"
  fi
done

# PWA检查
echo "📱 PWA检查..."
if [ -f "dist/manifest.json" ]; then
  echo "✅ PWA manifest存在"
else
  echo "❌ PWA manifest缺失"
fi

if [ -f "dist/sw.js" ]; then
  echo "✅ Service Worker存在"
else
  echo "❌ Service Worker缺失"
fi

# SSG检查
if [ -f "dist/index.html" ]; then
  echo "✅ 静态页面生成成功"
else
  echo "❌ 静态页面生成失败"
fi

# 生成可视化报告
echo "📈 生成bundle可视化..."
rollup-plugin-visualizer dist/js/*.json --output stats.html

echo "✅ 构建分析完成!"
echo "📊 打开 stats.html 查看详细报告"

# Lighthouse测试提示
echo "🔍 建议运行Lighthouse测试:"
echo "lighthouse https://localhost:4173 --output html --output-path lighthouse-report.html"