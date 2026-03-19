import { useState, useEffect } from 'react';
import { Player, Team } from '../types';

const PLAYERS_KEY = 'search_ff_players';
const TEAMS_KEY = 'search_ff_teams';

const INITIAL_PLAYERS: Player[] = [
  {
    id: 'p1',
    game_name: 'NinjaX',
    uid: '123456789',
    older_squads: 'Team Alpha, Elite Squad',
    esports_experience: '2 years, played in FFIC 2023',
    experience_level: 'Pro',
    clips_link: 'https://youtube.com/watch?v=example',
    social_links: { instagram: '@ninjax_ff', discord: 'NinjaX#1234' },
    role: 'Rusher',
    kd_ratio: 4.5,
    win_rate: 65,
    region: 'India',
    ai_score: 92,
    ai_analysis: {
      strengths: ['Aggressive entry fragger', 'High headshot rate', 'Excellent close-quarters movement'],
      weaknesses: ['Sometimes overextends without support', 'Average sniper skills'],
      summary: 'A highly skilled rusher with proven tournament experience. Excels in aggressive pushes and clutch situations.'
    },
    availability: 'Looking for Team',
    device: 'iPhone 14 Pro Max',
    sensitivity: 'High',
    created_at: new Date().toISOString()
  },
  {
    id: 'p2',
    game_name: 'SnipeGod',
    uid: '987654321',
    older_squads: 'None',
    esports_experience: '1 year, local scrims',
    experience_level: 'Semi-Pro',
    clips_link: 'https://youtube.com/watch?v=example2',
    social_links: { youtube: 'SnipeGodFF' },
    role: 'Sniper',
    kd_ratio: 3.2,
    win_rate: 55,
    region: 'Brazil',
    ai_score: 85,
    ai_analysis: {
      strengths: ['Incredible AWM accuracy', 'Good positioning', 'Patient playstyle'],
      weaknesses: ['Struggles in close-range 1v1s', 'Needs better communication'],
      summary: 'A solid sniper with great potential. Needs to work on close-range combat and team coordination.'
    },
    availability: 'Active',
    device: 'iPad Pro M2',
    created_at: new Date().toISOString()
  }
];

export function useStore() {
  const [players, setPlayers] = useState<Player[]>([]);
  const [teams, setTeams] = useState<Team[]>([]);

  useEffect(() => {
    const storedPlayers = localStorage.getItem(PLAYERS_KEY);
    if (storedPlayers) {
      setPlayers(JSON.parse(storedPlayers));
    } else {
      setPlayers(INITIAL_PLAYERS);
      localStorage.setItem(PLAYERS_KEY, JSON.stringify(INITIAL_PLAYERS));
    }

    const storedTeams = localStorage.getItem(TEAMS_KEY);
    if (storedTeams) {
      setTeams(JSON.parse(storedTeams));
    }
  }, []);

  const addPlayer = (player: Player) => {
    const updatedPlayers = [player, ...players];
    setPlayers(updatedPlayers);
    localStorage.setItem(PLAYERS_KEY, JSON.stringify(updatedPlayers));
  };

  const addTeam = (team: Team) => {
    const updatedTeams = [team, ...teams];
    setTeams(updatedTeams);
    localStorage.setItem(TEAMS_KEY, JSON.stringify(updatedTeams));
  };

  return { players, teams, addPlayer, addTeam };
}
