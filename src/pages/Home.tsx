import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { Search, Trophy, Target, Shield, ArrowRight } from 'lucide-react';
import { Button } from '../components/ui/Button';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/Card';
import { Badge } from '../components/ui/Badge';
import { useStore } from '../lib/store';

export function Home() {
  const { players } = useStore();
  const trendingPlayers = players.slice(0, 3);

  return (
    <div className="space-y-16">
      <section className="relative overflow-hidden rounded-3xl bg-zinc-900 border border-zinc-800 px-6 py-24 text-center sm:px-12 lg:px-16">
        <div className="absolute inset-0 bg-[url('https://picsum.photos/seed/esports/1920/1080?blur=4')] bg-cover bg-center opacity-10" />
        <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-zinc-950/80 to-transparent" />
        
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="relative z-10 mx-auto max-w-3xl space-y-8"
        >
          <Badge variant="outline" className="border-yellow-500/50 text-yellow-500 bg-yellow-500/10 px-4 py-1.5 text-sm">
            AI-Powered Recruitment
          </Badge>
          <h1 className="text-5xl font-extrabold tracking-tight text-white sm:text-6xl lg:text-7xl">
            Find Your Next <span className="text-transparent bg-clip-text bg-gradient-to-r from-yellow-400 to-orange-500">Champion</span>
          </h1>
          <p className="text-lg text-zinc-400 max-w-2xl mx-auto">
            The ultimate Free Fire player discovery platform. We use Gemini AI to analyze gameplay, verify skills, and match teams with the perfect players.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
            <Link to="/search">
              <Button className="h-12 px-8 text-base w-full sm:w-auto">
                <Search className="mr-2 h-5 w-5" />
                Find Players
              </Button>
            </Link>
            <Link to="/submit">
              <Button variant="outline" className="h-12 px-8 text-base w-full sm:w-auto">
                <Trophy className="mr-2 h-5 w-5" />
                Submit Profile
              </Button>
            </Link>
          </div>
        </motion.div>
      </section>

      <section className="space-y-8">
        <div className="flex items-center justify-between">
          <h2 className="text-3xl font-bold tracking-tight">Trending Players</h2>
          <Link to="/search" className="text-sm font-medium text-yellow-500 hover:text-yellow-400 flex items-center">
            View all <ArrowRight className="ml-1 h-4 w-4" />
          </Link>
        </div>
        
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {trendingPlayers.map((player, i) => (
            <motion.div
              key={player.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: i * 0.1 }}
            >
              <Link to={`/player/${player.id}`}>
                <Card className="group hover:border-yellow-500/50 transition-colors cursor-pointer h-full">
                  <CardHeader className="pb-4">
                    <div className="flex items-start justify-between">
                      <div>
                        <CardTitle className="text-xl text-white group-hover:text-yellow-500 transition-colors">
                          {player.game_name}
                        </CardTitle>
                        <p className="text-sm text-zinc-500 mt-1">{player.region}</p>
                      </div>
                      <div className="flex flex-col items-end gap-2">
                        <Badge>{player.role}</Badge>
                        <div className="flex items-center text-xs font-medium text-zinc-400">
                          <Target className="mr-1 h-3 w-3 text-red-500" />
                          {player.kd_ratio} K/D
                        </div>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      <div className="flex items-center justify-between rounded-lg bg-zinc-950 p-3 border border-zinc-800/50">
                        <div className="flex items-center gap-2">
                          <Shield className="h-4 w-4 text-yellow-500" />
                          <span className="text-sm font-medium text-zinc-300">AI Score</span>
                        </div>
                        <span className="text-lg font-bold text-white">{player.ai_score}<span className="text-xs text-zinc-500 font-normal">/100</span></span>
                      </div>
                      <p className="text-sm text-zinc-400 line-clamp-2">
                        {player.ai_analysis.summary}
                      </p>
                    </div>
                  </CardContent>
                </Card>
              </Link>
            </motion.div>
          ))}
        </div>
      </section>
    </div>
  );
}
