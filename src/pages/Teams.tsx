import { motion } from 'motion/react';
import { Users, Plus, Target, Shield, ArrowRight } from 'lucide-react';
import { Button } from '../components/ui/Button';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/Card';
import { Badge } from '../components/ui/Badge';

export function Teams() {
  const mockTeams = [
    {
      id: 't1',
      name: 'Team Alpha',
      lookingFor: 'Aggressive Rusher',
      region: 'India',
      requirements: 'Min 4.0 K/D, Pro Experience',
      matches: 12
    },
    {
      id: 't2',
      name: 'Elite Squad',
      lookingFor: 'Support / IGL',
      region: 'Brazil',
      requirements: 'Good comms, 2+ years experience',
      matches: 5
    },
    {
      id: 't3',
      name: 'Sniper Gods',
      lookingFor: 'Sniper',
      region: 'Global',
      requirements: 'AWM Specialist, 80+ AI Score',
      matches: 8
    }
  ];

  return (
    <div className="space-y-8">
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div className="space-y-1">
          <h1 className="text-3xl font-bold tracking-tight text-white">Team Dashboard</h1>
          <p className="text-zinc-400">Find the perfect players for your roster.</p>
        </div>
        <Button className="w-full md:w-auto">
          <Plus className="mr-2 h-4 w-4" /> Create Team Profile
        </Button>
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {mockTeams.map((team, i) => (
          <motion.div
            key={team.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: i * 0.1 }}
          >
            <Card className="bg-zinc-900 border-zinc-800 h-full flex flex-col">
              <CardHeader>
                <div className="flex items-start justify-between">
                  <div>
                    <CardTitle className="text-xl text-white">{team.name}</CardTitle>
                    <p className="text-sm text-zinc-500 mt-1">{team.region}</p>
                  </div>
                  <Badge variant="outline" className="border-yellow-500/30 text-yellow-500 bg-yellow-500/10">
                    Recruiting
                  </Badge>
                </div>
              </CardHeader>
              <CardContent className="flex-1 flex flex-col justify-between space-y-6">
                <div className="space-y-4">
                  <div>
                    <div className="text-xs font-medium text-zinc-500 mb-1 uppercase tracking-wider">Looking For</div>
                    <div className="flex items-center gap-2 text-white font-medium">
                      <Target className="h-4 w-4 text-red-500" /> {team.lookingFor}
                    </div>
                  </div>
                  <div>
                    <div className="text-xs font-medium text-zinc-500 mb-1 uppercase tracking-wider">Requirements</div>
                    <p className="text-sm text-zinc-300 bg-zinc-950 p-3 rounded-lg border border-zinc-800/50">
                      {team.requirements}
                    </p>
                  </div>
                </div>
                
                <div className="pt-4 border-t border-zinc-800 flex items-center justify-between">
                  <div className="flex items-center gap-2 text-sm text-emerald-500 font-medium">
                    <Shield className="h-4 w-4" /> {team.matches} AI Matches
                  </div>
                  <Button variant="ghost" className="h-8 px-2 text-yellow-500 hover:text-yellow-400">
                    View <ArrowRight className="ml-1 h-4 w-4" />
                  </Button>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
