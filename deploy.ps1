Write-Host "=====================================" -ForegroundColor Cyan
Write-Host "Unity Dev Blog - 一键部署脚本" -ForegroundColor Cyan
Write-Host "=====================================" -ForegroundColor Cyan

$ErrorActionPreference = "Stop"

try {
    Write-Host "`n[1/6] 检查 Node.js 环境..." -ForegroundColor Yellow
    $nodeVersion = node -v
    if (-not $nodeVersion) {
        throw "Node.js 未安装，请先安装 Node.js"
    }
    Write-Host "✓ Node.js 版本: $nodeVersion" -ForegroundColor Green

    Write-Host "`n[2/6] 构建项目..." -ForegroundColor Yellow
    npm run build
    if (-not (Test-Path "dist")) {
        throw "构建失败，dist 目录不存在"
    }
    Write-Host "✓ 项目构建成功" -ForegroundColor Green

    Write-Host "`n[3/6] 切换到 gh-pages 分支..." -ForegroundColor Yellow
    git checkout gh-pages
    Write-Host "✓ 已切换到 gh-pages 分支" -ForegroundColor Green

    Write-Host "`n[4/6] 更新部署文件..." -ForegroundColor Yellow
    if (Test-Path "assets") {
        Remove-Item -Recurse -Force "assets" -ErrorAction SilentlyContinue
    }
    if (Test-Path "index.html") {
        Remove-Item -Force "index.html" -ErrorAction SilentlyContinue
    }
    Copy-Item -Recurse "dist\*" -Destination "." -Force
    Write-Host "✓ 部署文件已更新" -ForegroundColor Green

    Write-Host "`n[5/6] 提交并推送..." -ForegroundColor Yellow
    git add -A
    $commitMessage = "Deploy: $(Get-Date -Format 'yyyy-MM-dd HH:mm:ss')"
    git commit -m $commitMessage
    git push origin gh-pages
    Write-Host "✓ 已推送到 GitHub" -ForegroundColor Green

    Write-Host "`n[6/6] 切换回 main 分支..." -ForegroundColor Yellow
    git checkout main
    Write-Host "✓ 已切换回 main 分支" -ForegroundColor Green

    Write-Host "`n=====================================" -ForegroundColor Cyan
    Write-Host "🎉 部署成功！" -ForegroundColor Green
    Write-Host "网站地址: https://jimryychao.github.io" -ForegroundColor Green
    Write-Host "=====================================" -ForegroundColor Cyan
}
catch {
    Write-Host "`n❌ 部署失败: $_" -ForegroundColor Red
    Write-Host "尝试切换回 main 分支..." -ForegroundColor Yellow
    git checkout main 2>$null
    exit 1
}
