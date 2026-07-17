Write-Host "=====================================" -ForegroundColor Cyan
Write-Host "Unity Dev Blog - 一键部署脚本" -ForegroundColor Cyan
Write-Host "=====================================" -ForegroundColor Cyan

$ErrorActionPreference = "Stop"

try {
    Write-Host "`n[1/4] 检查 Node.js 环境..." -ForegroundColor Yellow
    $nodeVersion = node -v
    if (-not $nodeVersion) {
        throw "Node.js 未安装，请先安装 Node.js"
    }
    Write-Host "✓ Node.js 版本: $nodeVersion" -ForegroundColor Green

    Write-Host "`n[2/4] 构建项目..." -ForegroundColor Yellow
    npm run build
    if (-not (Test-Path "dist")) {
        throw "构建失败，dist 目录不存在"
    }
    Write-Host "✓ 项目构建成功" -ForegroundColor Green

    Write-Host "`n[3/4] 提交并推送到 main 分支..." -ForegroundColor Yellow
    git add -A
    $commitMessage = "Deploy: $(Get-Date -Format 'yyyy-MM-dd HH:mm:ss')"
    git commit -m $commitMessage
    git push origin main
    Write-Host "✓ 已推送到 main 分支" -ForegroundColor Green

    Write-Host "`n[4/4] 触发 GitHub Actions 部署..." -ForegroundColor Yellow
    Write-Host "⏳ 等待 GitHub Actions 自动构建和部署..." -ForegroundColor Blue
    Write-Host "✓ 部署任务已触发" -ForegroundColor Green

    Write-Host "`n=====================================" -ForegroundColor Cyan
    Write-Host "🎉 部署成功！" -ForegroundColor Green
    Write-Host "网站地址: https://jimryychao.github.io" -ForegroundColor Green
    Write-Host "部署状态: https://github.com/JimryYchao/JimryYchao.github.io/actions" -ForegroundColor Green
    Write-Host "=====================================" -ForegroundColor Cyan
}
catch {
    Write-Host "`n❌ 部署失败: $_" -ForegroundColor Red
    exit 1
}
