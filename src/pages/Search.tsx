import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { Search as SearchIcon, Filter, Target, Shield, MapPin } from 'lucide-react';
import { Input } from '../components/ui/Input';
import { Button } from '../components/ui/Button';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/Card';
import { Badge } from '../components/ui/Badge';
import { useStore } from '../lib/store';
import { Role, ExperienceLevel } from '../types';

export function Search() {
  const { players } = useStore();
  const [searchTerm, setSearchTerm] = useState('');
  const [roleFilter, setRoleFilter] = useState<Role | 'All'>('All');
  const [expFilter, setExpFilter] = useState<ExperienceLevel | 'All'>('All');

  const filteredPlayers = players.filter(player => {
    const matchesSearch = player.game_name.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          player.region.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesRole = roleFilter === 'All' || player.role === roleFilter;
    const matchesExp = expFilter === 'All' || player.experience_level === expFilter;
    
    return matchesSearch && matchesRole && matchesExp;
  });

  return (
    <div className="space-y-8">
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <h1 className="text-3xl font-bold tracking-tight text-white">Player Database</h1>
        <div className="flex items-center gap-2 text-sm text-zinc-400">
          <Shield className="h-4 w-4 text-yellow-500" />
          <span>{players.length} Verified Players</span>
        </div>
      </div>

      <Card className="bg-zinc-900 border-zinc-800">
        <CardContent className="p-4 sm:p-6 flex flex-col gap-4 sm:flex-row">
          <div className="relative flex-1">
            <SearchIcon className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-zinc-500" />
            <Input 
              placeholder="Search by IGN or Region..." 
              className="pl-9 bg-zinc-950 border-zinc-800"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
          <div className="flex gap-2">
            <select 
              className="h-10 rounded-md border border-zinc-800 bg-zinc-950 px-3 py-2 text-sm text-zinc-100 focus:outline-none focus:ring-2 focus:ring-yellow-500"
              value={roleFilter}
              onChange={(e) => setRoleFilter(e.target.value as Role | 'All')}
            >
              <option value="All">All Roles</option>
              <option value="Rusher">Rusher</option>
              <option value="Sniper">Sniper</option>
              <option value="Support">Support</option>
              <option value="IGL">IGL</option>
            </select>
            <select 
              className="h-10 rounded-md border border-zinc-800 bg-zinc-950 px-3 py-2 text-sm text-zinc-100 focus:outline-none focus:ring-2 focus:ring-yellow-500"
              value={expFilter}
              onChange={(e) => setExpFilter(e.target.value as ExperienceLevel | 'All')}
            >
              <option value="All">All Experience</option>
              <option value="Beginner">Beginner</option>
              <option value="Semi-Pro">Semi-Pro</option>
              <option value="Pro">Pro</option>
            </select>
          </div>
        </CardContent>
      </Card>

      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {filteredPlayers.map((player, i) => (
          <motion.div
            key={player.id}
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.3, delay: i * 0.05 }}
          >
            <Link to={`/player/${player.id}`}>
              <Card className="group hover:border-yellow-500/50 transition-all cursor-pointer h-full bg-zinc-900/50 hover:bg-zinc-900">
                <CardHeader className="pb-4">
                  <div className="flex items-start justify-between">
                    <div>
                      <CardTitle className="text-xl text-white group-hover:text-yellow-500 transition-colors">
                        {player.game_name}
                      </CardTitle>
                      <div className="flex items-center text-sm text-zinc-500 mt-1">
                        <MapPin className="mr-1 h-3 w-3" />
                        {player.region}
                      </div>
                    </div>
                    <Badge variant={player.availability === 'Active' ? 'default' : 'outline'} className="text-[10px] px-2 py-0.5">
                      {player.availability}
                    </Badge>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="flex gap-2 flex-wrap">
                      <Badge variant="secondary">{player.role}</Badge>
                      <Badge variant="secondary">{player.experience_level}</Badge>
                    </div>
                    
                    <div className="grid grid-cols-2 gap-2">
                      <div className="rounded-lg bg-zinc-950 p-2 border border-zinc-800/50 text-center">
                        <div className="text-xs text-zinc-500 mb-1">AI Score</div>
                        <div className="text-lg font-bold text-yellow-500">{player.ai_score}</div>
                      </div>
                      <div className="rounded-lg bg-zinc-950 p-2 border border-zinc-800/50 text-center">
                        <div className="text-xs text-zinc-500 mb-1">K/D Ratio</div>
                        <div className="text-lg font-bold text-white">{player.kd_ratio}</div>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </Link>
          </motion.div>
        ))}
        
        {filteredPlayers.length === 0 && (
          <div className="col-span-full py-24 text-center text-zinc-500">
            <Filter className="mx-auto h-12 w-12 mb-4 opacity-20" />
            <p className="text-lg font-medium text-zinc-400">No players found</p>
            <p className="text-sm">Try adjusting your filters or search term.</p>
          </div>
        )}
      </div>
    </div>
  );
}
