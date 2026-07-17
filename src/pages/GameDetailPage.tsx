import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, Gamepad2, Volume2, VolumeX, Maximize2, RefreshCw } from 'lucide-react';
import { useState } from 'react';
import { games } from '../data/games';

export default function GameDetailPage() {
  const { id } = useParams<{ id: string }>();
  const [isMuted, setIsMuted] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [isRefreshing, setIsRefreshing] = useState(false);

  const game = games.find((g) => g.id === id);

  if (!game) {
    return (
      <div className="min-h-screen pt-16 flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-white mb-4">游戏不存在</h2>
          <Link
            to="/games"
            className="inline-flex items-center gap-2 text-accent-400 hover:text-accent-300"
          >
            <ArrowLeft size={20} />
            返回游戏列表
          </Link>
        </div>
      </div>
    );
  }

  const handleRefresh = () => {
    setIsRefreshing(true);
    setTimeout(() => setIsRefreshing(false), 1000);
  };

  const handleFullscreen = () => {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen();
      setIsFullscreen(true);
    } else {
      document.exitFullscreen();
      setIsFullscreen(false);
    }
  };

  return (
    <div className="min-h-screen pt-16 pb-20 bg-dark-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex items-center justify-between mb-6">
          <Link
            to="/games"
            className="inline-flex items-center gap-2 text-gray-400 hover:text-white transition-colors"
          >
            <ArrowLeft size={20} />
            返回游戏列表
          </Link>

          <div className="flex items-center gap-3">
            <button
              onClick={handleRefresh}
              className="p-2 rounded-lg bg-dark-700 text-gray-400 hover:text-white hover:bg-dark-600 transition-all"
              title="刷新游戏"
            >
              <RefreshCw size={20} className={isRefreshing ? 'animate-spin' : ''} />
            </button>
            <button
              onClick={() => setIsMuted(!isMuted)}
              className="p-2 rounded-lg bg-dark-700 text-gray-400 hover:text-white hover:bg-dark-600 transition-all"
              title={isMuted ? '取消静音' : '静音'}
            >
              {isMuted ? <VolumeX size={20} /> : <Volume2 size={20} />}
            </button>
            <button
              onClick={handleFullscreen}
              className="p-2 rounded-lg bg-dark-700 text-gray-400 hover:text-white hover:bg-dark-600 transition-all"
              title={isFullscreen ? '退出全屏' : '全屏'}
            >
              <Maximize2 size={20} />
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          <div className="lg:col-span-3">
            <div className="relative rounded-2xl overflow-hidden bg-dark-800 border border-dark-600">
              <div className="aspect-video">
                <iframe
                  src={game.webglUrl}
                  title={game.title}
                  className="w-full h-full border-none"
                  allow="autoplay; fullscreen"
                  sandbox="allow-same-origin allow-scripts allow-forms"
                />
              </div>
              <div className="absolute top-4 left-4 px-3 py-1 bg-dark-800/80 backdrop-blur rounded-lg text-white text-sm font-medium">
                {game.genre}
              </div>
            </div>
          </div>

          <div className="space-y-4">
            <div className="rounded-xl p-6 bg-dark-700 border border-dark-600">
              <h1 className="text-2xl font-bold text-white mb-2">{game.title}</h1>
              <p className="text-gray-400">{game.description}</p>
            </div>

            <div className="rounded-xl p-6 bg-dark-700 border border-dark-600">
              <h3 className="font-semibold text-white mb-4 flex items-center gap-2">
                <Gamepad2 size={20} />
                操作说明
              </h3>
              <p className="text-gray-300 text-sm leading-relaxed">
                {game.controls}
              </p>
            </div>

            <div className="rounded-xl p-6 bg-gradient-to-br from-unity/20 to-orange-500/20 border border-unity/30">
              <h3 className="font-semibold text-white mb-2">游戏提示</h3>
              <ul className="text-gray-300 text-sm space-y-2">
                <li className="flex items-start gap-2">
                  <span className="text-unity">•</span>
                  确保浏览器支持 WebGL
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-unity">•</span>
                  使用最新版本的 Chrome 或 Firefox
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-unity">•</span>
                  首次加载可能需要一些时间
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
