import { useState } from 'react';
import { Filter } from 'lucide-react';
import GameCard from '../components/GameCard';
import { games } from '../data/games';

type GenreType = 'all' | string;

export default function GamesPage() {
  const [activeGenre, setActiveGenre] = useState<GenreType>('all');

  const genres = ['all', ...new Set(games.map((g) => g.genre))];

  const filteredGames = activeGenre === 'all'
    ? games
    : games.filter((g) => g.genre === activeGenre);

  return (
    <div className="min-h-screen pt-16 pb-20">
      <div className="bg-gradient-to-br from-unity/10 via-dark-900 to-orange-500/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="text-center">
            <p className="text-unity text-sm font-medium tracking-wider uppercase mb-2">
              Games
            </p>
            <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
              小游戏<span className="text-unity">试玩</span>
            </h1>
            <p className="text-gray-400 max-w-2xl mx-auto">
              在线试玩我的 Unity 小游戏项目，体验不同类型的游戏玩法。
            </p>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex flex-wrap justify-center gap-3 mb-12">
          {genres.map((genre) => (
            <button
              key={genre}
              onClick={() => setActiveGenre(genre)}
              className={`inline-flex items-center gap-2 px-5 py-2.5 rounded-xl font-medium text-sm transition-all ${
                activeGenre === genre
                  ? 'bg-unity text-white shadow-lg shadow-unity/30'
                  : 'bg-dark-700 text-gray-400 hover:text-white hover:bg-dark-600 border border-dark-600'
              }`}
            >
              <Filter size={16} />
              {genre === 'all' ? '全部' : genre}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredGames.map((game) => (
            <GameCard key={game.id} game={game} />
          ))}
        </div>

        {filteredGames.length === 0 && (
          <div className="text-center py-16">
            <p className="text-gray-400">暂无该类型的游戏</p>
          </div>
        )}
      </div>
    </div>
  );
}
