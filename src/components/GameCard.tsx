import { Play, Gamepad2 } from 'lucide-react';
import type { Game } from '../data/types';

interface GameCardProps {
  game: Game;
}

export default function GameCard({ game }: GameCardProps) {
  return (
    <div className="group relative rounded-2xl overflow-hidden bg-dark-700 border border-dark-600 card-hover">
      <div className="aspect-video overflow-hidden relative">
        <img
          src={game.thumbnail}
          alt={game.title}
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-dark-900 via-dark-900/50 to-transparent" />
        
        <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
          <button className="p-4 rounded-full bg-accent-500 hover:bg-accent-600 text-white shadow-lg shadow-accent-500/50 animate-pulse-glow">
            <Play size={28} className="ml-1" />
          </button>
        </div>
      </div>

      <div className="p-5">
        <div className="flex items-center justify-between mb-2">
          <h3 className="text-lg font-bold text-white group-hover:text-accent-400 transition-colors">
            {game.title}
          </h3>
          <span className="px-2 py-1 bg-unity/20 text-unity text-xs font-medium rounded-lg">
            {game.genre}
          </span>
        </div>
        <p className="text-gray-400 text-sm mb-3 line-clamp-2">
          {game.description}
        </p>

        <div className="flex items-center gap-2 text-gray-500 text-xs mb-4">
          <Gamepad2 size={14} />
          {game.controls.length > 30 ? `${game.controls.substring(0, 30)}...` : game.controls}
        </div>

        <a
          href={`/games/${game.id}`}
          className="w-full py-3 rounded-xl bg-gradient-to-r from-accent-500 to-accent-700 text-white font-medium text-sm hover:from-accent-600 hover:to-accent-800 transition-all"
        >
          开始游戏
        </a>
      </div>
    </div>
  );
}
