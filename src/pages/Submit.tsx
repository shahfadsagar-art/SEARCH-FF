import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'motion/react';
import { Sparkles, Upload, AlertCircle } from 'lucide-react';
import { Input } from '../components/ui/Input';
import { Button } from '../components/ui/Button';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/Card';
import { useStore } from '../lib/store';
import { analyzePlayerProfile } from '../lib/gemini';
import { Player, ExperienceLevel, Availability } from '../types';

export function Submit() {
  const navigate = useNavigate();
  const { addPlayer } = useStore();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formData, setFormData] = useState({
    game_name: '',
    uid: '',
    older_squads: '',
    esports_experience: '',
    experience_level: 'Beginner' as ExperienceLevel,
    clips_link: '',
    clip_description: '',
    social_links: { instagram: '', discord: '', youtube: '' },
    kd_ratio: '',
    win_rate: '',
    region: '',
    availability: 'Active' as Availability,
    device: '',
    sensitivity: ''
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      // Analyze profile with Gemini
      const aiAnalysis = await analyzePlayerProfile(formData);

      const newPlayer: Player = {
        id: `p_${Date.now()}`,
        game_name: formData.game_name,
        uid: formData.uid,
        older_squads: formData.older_squads,
        esports_experience: formData.esports_experience,
        experience_level: formData.experience_level,
        clips_link: formData.clips_link,
        social_links: formData.social_links,
        role: aiAnalysis.role,
        kd_ratio: parseFloat(formData.kd_ratio) || 0,
        win_rate: parseFloat(formData.win_rate) || 0,
        region: formData.region,
        ai_score: aiAnalysis.ai_score,
        ai_analysis: {
          strengths: aiAnalysis.strengths,
          weaknesses: aiAnalysis.weaknesses,
          summary: aiAnalysis.summary
        },
        availability: formData.availability,
        device: formData.device,
        sensitivity: formData.sensitivity,
        created_at: new Date().toISOString()
      };

      addPlayer(newPlayer);
      navigate(`/player/${newPlayer.id}`);
    } catch (error) {
      console.error('Submission failed:', error);
      alert('Failed to analyze profile. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    if (name.startsWith('social_')) {
      const socialKey = name.split('_')[1];
      setFormData(prev => ({
        ...prev,
        social_links: { ...prev.social_links, [socialKey]: value }
      }));
    } else {
      setFormData(prev => ({ ...prev, [name]: value }));
    }
  };

  return (
    <div className="max-w-3xl mx-auto space-y-8">
      <div className="text-center space-y-4">
        <h1 className="text-4xl font-bold tracking-tight text-white">Submit Player Profile</h1>
        <p className="text-zinc-400">
          Our AI will analyze your stats and playstyle description to generate a verified profile.
        </p>
      </div>

      <Card className="bg-zinc-900 border-zinc-800">
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-yellow-500">
            <Sparkles className="h-5 w-5" />
            AI-Powered Verification
          </CardTitle>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid gap-6 sm:grid-cols-2">
              <div className="space-y-2">
                <label className="text-sm font-medium text-zinc-300">In-Game Name (IGN) *</label>
                <Input required name="game_name" value={formData.game_name} onChange={handleChange} placeholder="e.g. NinjaX" />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium text-zinc-300">Free Fire UID *</label>
                <Input required name="uid" value={formData.uid} onChange={handleChange} placeholder="e.g. 123456789" />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium text-zinc-300">Region / Country *</label>
                <Input required name="region" value={formData.region} onChange={handleChange} placeholder="e.g. India, Brazil" />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium text-zinc-300">Experience Level *</label>
                <select 
                  required
                  name="experience_level"
                  className="flex h-10 w-full rounded-md border border-zinc-800 bg-zinc-950 px-3 py-2 text-sm text-zinc-100 focus:outline-none focus:ring-2 focus:ring-yellow-500"
                  value={formData.experience_level}
                  onChange={handleChange}
                >
                  <option value="Beginner">Beginner</option>
                  <option value="Semi-Pro">Semi-Pro</option>
                  <option value="Pro">Pro</option>
                </select>
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium text-zinc-300">K/D Ratio *</label>
                <Input required type="number" step="0.01" name="kd_ratio" value={formData.kd_ratio} onChange={handleChange} placeholder="e.g. 3.5" />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium text-zinc-300">Win Rate (%) *</label>
                <Input required type="number" step="0.1" name="win_rate" value={formData.win_rate} onChange={handleChange} placeholder="e.g. 45.5" />
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium text-zinc-300">Esports Experience</label>
              <Input name="esports_experience" value={formData.esports_experience} onChange={handleChange} placeholder="Tournaments played, achievements..." />
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium text-zinc-300">Older Squads</label>
              <Input name="older_squads" value={formData.older_squads} onChange={handleChange} placeholder="Previous teams..." />
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium text-zinc-300">Clips Link (YouTube/TikTok) *</label>
              <Input required name="clips_link" value={formData.clips_link} onChange={handleChange} placeholder="https://..." />
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium text-zinc-300 flex items-center gap-2">
                Playstyle Description * 
                <span className="text-xs text-yellow-500 bg-yellow-500/10 px-2 py-0.5 rounded-full">Used for AI Analysis</span>
              </label>
              <textarea 
                required
                name="clip_description"
                value={formData.clip_description}
                onChange={handleChange}
                className="flex min-h-[100px] w-full rounded-md border border-zinc-800 bg-zinc-950 px-3 py-2 text-sm text-zinc-100 focus:outline-none focus:ring-2 focus:ring-yellow-500"
                placeholder="Describe your playstyle in the clip. E.g., 'Aggressive pushes with M1887, good movement, entry fragger...'"
              />
            </div>

            <div className="grid gap-6 sm:grid-cols-3 pt-4 border-t border-zinc-800">
              <div className="space-y-2">
                <label className="text-sm font-medium text-zinc-300">Instagram</label>
                <Input name="social_instagram" value={formData.social_links.instagram} onChange={handleChange} placeholder="@username" />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium text-zinc-300">Discord</label>
                <Input name="social_discord" value={formData.social_links.discord} onChange={handleChange} placeholder="User#1234" />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium text-zinc-300">YouTube</label>
                <Input name="social_youtube" value={formData.social_links.youtube} onChange={handleChange} placeholder="Channel Name" />
              </div>
            </div>

            <Button type="submit" className="w-full h-12 text-base mt-8" disabled={isSubmitting}>
              {isSubmitting ? (
                <motion.div
                  animate={{ rotate: 360 }}
                  transition={{ repeat: Infinity, duration: 1, ease: "linear" }}
                  className="mr-2"
                >
                  <Sparkles className="h-5 w-5" />
                </motion.div>
              ) : (
                <Upload className="mr-2 h-5 w-5" />
              )}
              {isSubmitting ? 'AI is analyzing profile...' : 'Submit Profile & Generate AI Score'}
            </Button>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
