import { useParams, Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { Shield, Target, Trophy, MapPin, Play, MessageSquare, Instagram, Youtube, UserCheck, AlertTriangle, Sparkles } from 'lucide-react';
import { Button } from '../components/ui/Button';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/Card';
import { Badge } from '../components/ui/Badge';
import { useStore } from '../lib/store';

export function Profile() {
  const { id } = useParams<{ id: string }>();
  const { players } = useStore();
  const player = players.find(p => p.id === id);

  if (!player) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[50vh] space-y-4">
        <AlertTriangle className="h-12 w-12 text-yellow-500" />
        <h2 className="text-2xl font-bold text-white">Player Not Found</h2>
        <Link to="/search">
          <Button variant="outline">Back to Search</Button>
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-5xl mx-auto space-y-8">
      {/* Header Section */}
      <div className="relative overflow-hidden rounded-3xl bg-zinc-900 border border-zinc-800 p-8 sm:p-12">
        <div className="absolute inset-0 bg-gradient-to-br from-yellow-500/10 via-zinc-900 to-zinc-950" />
        
        <div className="relative z-10 flex flex-col md:flex-row gap-8 items-start md:items-center justify-between">
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <Badge variant={player.availability === 'Active' ? 'default' : 'outline'} className="px-3 py-1 text-sm">
                {player.availability}
              </Badge>
              <Badge variant="secondary" className="px-3 py-1 text-sm">
                <MapPin className="mr-1 h-3 w-3" /> {player.region}
              </Badge>
            </div>
            
            <h1 className="text-5xl font-extrabold tracking-tight text-white">
              {player.game_name}
            </h1>
            
            <div className="flex items-center gap-4 text-zinc-400">
              <span className="flex items-center gap-1">
                <UserCheck className="h-4 w-4 text-yellow-500" /> UID: {player.uid}
              </span>
              <span className="flex items-center gap-1">
                <Trophy className="h-4 w-4 text-yellow-500" /> {player.experience_level}
              </span>
            </div>
          </div>

          <div className="flex flex-col items-center justify-center bg-zinc-950/50 rounded-2xl p-6 border border-yellow-500/20 shadow-[0_0_30px_rgba(234,179,8,0.1)]">
            <div className="text-sm font-medium text-zinc-400 mb-2 flex items-center gap-2">
              <Shield className="h-4 w-4 text-yellow-500" /> AI Performance Score
            </div>
            <div className="text-6xl font-black text-transparent bg-clip-text bg-gradient-to-b from-yellow-400 to-yellow-600">
              {player.ai_score}
            </div>
            <div className="text-xs text-zinc-500 mt-2">Verified by Gemini 3.1 Pro</div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Left Column - Stats & Info */}
        <div className="space-y-8 lg:col-span-1">
          <Card className="bg-zinc-900 border-zinc-800">
            <CardHeader>
              <CardTitle className="text-lg text-white">Combat Stats</CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="grid grid-cols-2 gap-4">
                <div className="bg-zinc-950 rounded-xl p-4 border border-zinc-800/50">
                  <div className="text-sm text-zinc-500 mb-1">Role</div>
                  <div className="text-xl font-bold text-white">{player.role}</div>
                </div>
                <div className="bg-zinc-950 rounded-xl p-4 border border-zinc-800/50">
                  <div className="text-sm text-zinc-500 mb-1">K/D Ratio</div>
                  <div className="text-xl font-bold text-white flex items-center gap-2">
                    {player.kd_ratio} <Target className="h-4 w-4 text-red-500" />
                  </div>
                </div>
                <div className="bg-zinc-950 rounded-xl p-4 border border-zinc-800/50">
                  <div className="text-sm text-zinc-500 mb-1">Win Rate</div>
                  <div className="text-xl font-bold text-white">{player.win_rate}%</div>
                </div>
                <div className="bg-zinc-950 rounded-xl p-4 border border-zinc-800/50">
                  <div className="text-sm text-zinc-500 mb-1">Device</div>
                  <div className="text-sm font-bold text-white truncate">{player.device || 'Not specified'}</div>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="bg-zinc-900 border-zinc-800">
            <CardHeader>
              <CardTitle className="text-lg text-white">Contact & Socials</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <Button className="w-full justify-start bg-[#5865F2] hover:bg-[#4752C4] text-white border-none">
                <MessageSquare className="mr-2 h-4 w-4" />
                {player.social_links.discord || 'Connect on Discord'}
              </Button>
              {player.social_links.instagram && (
                <Button variant="outline" className="w-full justify-start">
                  <Instagram className="mr-2 h-4 w-4 text-pink-500" />
                  {player.social_links.instagram}
                </Button>
              )}
              {player.social_links.youtube && (
                <Button variant="outline" className="w-full justify-start">
                  <Youtube className="mr-2 h-4 w-4 text-red-500" />
                  {player.social_links.youtube}
                </Button>
              )}
            </CardContent>
          </Card>
        </div>

        {/* Right Column - AI Analysis & Experience */}
        <div className="space-y-8 lg:col-span-2">
          <Card className="bg-zinc-900 border-zinc-800 relative overflow-hidden">
            <div className="absolute top-0 right-0 p-4 opacity-10">
              <Shield className="h-32 w-32 text-yellow-500" />
            </div>
            <CardHeader>
              <CardTitle className="text-xl text-yellow-500 flex items-center gap-2">
                <Sparkles className="h-5 w-5" /> AI Gameplay Analysis
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-6 relative z-10">
              <p className="text-lg text-zinc-300 leading-relaxed">
                "{player.ai_analysis.summary}"
              </p>
              
              <div className="grid sm:grid-cols-2 gap-6">
                <div className="space-y-3">
                  <h4 className="text-sm font-semibold text-emerald-500 uppercase tracking-wider">Strengths</h4>
                  <ul className="space-y-2">
                    {player.ai_analysis.strengths.map((strength, i) => (
                      <li key={i} className="flex items-start gap-2 text-zinc-300">
                        <span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-emerald-500 flex-shrink-0" />
                        {strength}
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="space-y-3">
                  <h4 className="text-sm font-semibold text-red-500 uppercase tracking-wider">Areas to Improve</h4>
                  <ul className="space-y-2">
                    {player.ai_analysis.weaknesses.map((weakness, i) => (
                      <li key={i} className="flex items-start gap-2 text-zinc-300">
                        <span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-red-500 flex-shrink-0" />
                        {weakness}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="bg-zinc-900 border-zinc-800">
            <CardHeader>
              <CardTitle className="text-xl text-white">Experience & History</CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div>
                <h4 className="text-sm font-medium text-zinc-500 mb-2">Esports Experience</h4>
                <p className="text-zinc-300 bg-zinc-950 p-4 rounded-xl border border-zinc-800/50">
                  {player.esports_experience || 'No formal esports experience listed.'}
                </p>
              </div>
              <div>
                <h4 className="text-sm font-medium text-zinc-500 mb-2">Previous Squads</h4>
                <p className="text-zinc-300 bg-zinc-950 p-4 rounded-xl border border-zinc-800/50">
                  {player.older_squads || 'None'}
                </p>
              </div>
            </CardContent>
          </Card>

          {player.clips_link && (
            <Card className="bg-zinc-900 border-zinc-800">
              <CardHeader>
                <CardTitle className="text-xl text-white flex items-center gap-2">
                  <Play className="h-5 w-5 text-red-500" /> Featured Clip
                </CardTitle>
              </CardHeader>
              <CardContent>
                <a 
                  href={player.clips_link} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="group relative block w-full aspect-video rounded-xl overflow-hidden bg-zinc-950 border border-zinc-800 flex items-center justify-center hover:border-yellow-500/50 transition-colors"
                >
                  <div className="absolute inset-0 bg-[url('https://picsum.photos/seed/gaming/800/450?blur=2')] bg-cover bg-center opacity-30 group-hover:opacity-40 transition-opacity" />
                  <div className="relative z-10 flex flex-col items-center gap-3">
                    <div className="h-16 w-16 rounded-full bg-red-600 flex items-center justify-center shadow-lg shadow-red-600/20 group-hover:scale-110 transition-transform">
                      <Play className="h-8 w-8 text-white ml-1" />
                    </div>
                    <span className="font-medium text-white">Watch Gameplay Clip</span>
                  </div>
                </a>
              </CardContent>
            </Card>
          )}
        </div>
      </div>
    </div>
  );
}
