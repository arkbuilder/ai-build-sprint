'use client'

import { useState, useEffect } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Switch } from '@/components/ui/switch'
import { Badge } from '@/components/ui/badge'
import { Separator } from '@/components/ui/separator'
import { Calendar, Clock, Trophy, Code2, Share2, CheckCircle2, Copy, Github, Globe, FileText, Video, Linkedin, AlertCircle, Zap, Target, Award, Users } from 'lucide-react'
import { useToast } from '@/hooks/use-toast'

export default function SpringIntoAIPage() {
  const { toast } = useToast()
  const [countdown, setCountdown] = useState({ days: 0, hours: 0, minutes: 0, seconds: 0 })
  
  // Score calculator state
  const [linkedinPosts, setLinkedinPosts] = useState(0)
  const [youtubePosts, setYoutubePosts] = useState(0)
  const [blogPosts, setBlogPosts] = useState(0)
  const [substackPosts, setSubstackPosts] = useState(0)
  const [hasPublicRepo, setHasPublicRepo] = useState(false)
  const [hasHostedApp, setHasHostedApp] = useState(false)
  const [isThemeAligned, setIsThemeAligned] = useState(false)
  const [referencesCompetitor, setReferencesCompetitor] = useState(false)

  // Countdown timer to Feb 9, 2026, 8:00 AM CT
  useEffect(() => {
    const targetDate = new Date('2026-02-09T08:00:00-06:00').getTime()
    
    const interval = setInterval(() => {
      const now = new Date().getTime()
      const distance = targetDate - now
      
      if (distance < 0) {
        clearInterval(interval)
        setCountdown({ days: 0, hours: 0, minutes: 0, seconds: 0 })
        return
      }
      
      setCountdown({
        days: Math.floor(distance / (1000 * 60 * 60 * 24)),
        hours: Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)),
        minutes: Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60)),
        seconds: Math.floor((distance % (1000 * 60)) / 1000)
      })
    }, 1000)
    
    return () => clearInterval(interval)
  }, [])

  // Calculate score
  const calculateScore = () => {
    const contentPoints = (linkedinPosts * 5) + (youtubePosts * 15) + (blogPosts * 2) + (substackPosts * 2)
    const bonusPoints = (isThemeAligned ? 10 : 0) + (referencesCompetitor ? 10 : 0)
    
    let multiplier = 0
    if (hasPublicRepo && hasHostedApp) {
      multiplier = 2
    } else if (hasPublicRepo) {
      multiplier = 1
    }
    
    const baseScore = contentPoints + bonusPoints
    const totalScore = baseScore * multiplier
    
    return { contentPoints, bonusPoints, multiplier, totalScore, baseScore }
  }

  const score = calculateScore()

  const copyChecklist = () => {
    const checklist = `🚀 Week 1 Checklist - Spring into AI

📋 Build & Ship:
[ ] Build app(s) related to: Data visualization & interactions
[ ] Create public GitHub repo with README.md
[ ] Add screenshot to repo (/screenshots or /assets or in README)
[ ] Deploy to publicly accessible URL
[ ] Test the hosted app works (provide guest access if login required)

📝 Content Creation (pick at least one):
[ ] LinkedIn post (5 pts each)
[ ] YouTube video 5+ min with PiP (15 pts each)
[ ] Blog post (2 pts each)
[ ] Substack post (2 pts each)

✅ README Requirements:
[ ] 1-2 sentence description of what it is
[ ] Instructions on how to run it
[ ] Link to live hosted app
[ ] Screenshot included

🎯 Bonus Opportunities:
[ ] Build clearly operates within the week's theme (+10 pts)
[ ] Reference another competitor's work (+10 pts)

📤 Submit by Sunday 11:59 PM CT
Share your work for scoring!`

    navigator.clipboard.writeText(checklist)
    toast({
      title: "Checklist copied!",
      description: "Paste it anywhere to track your progress.",
    })
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <section className="relative border-b border-border bg-card">
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px]" />
        <div className="container relative mx-auto px-4 py-16 md:py-24">
          <div className="mx-auto max-w-4xl text-center">
            <Badge variant="secondary" className="mb-4 bg-accent/10 text-accent hover:bg-accent/20">
              <Zap className="mr-1 h-3 w-3" />
              5-Week Build Competition
            </Badge>
            <h1 className="mb-4 text-balance font-bold text-4xl text-foreground md:text-6xl lg:text-7xl">
              Spring into AI
            </h1>
            <p className="mb-8 text-balance text-muted-foreground text-xl md:text-2xl">
              Ship every week. Build in public. Learn fast. Stack reps.
            </p>
            
            {/* Countdown Timer */}
            <div className="mb-8">
              <div className="mb-3 flex items-center justify-center gap-2 text-muted-foreground text-sm">
                <Clock className="h-4 w-4" />
                <span>Week 1 starts Monday, Feb 9 @ 8:00 AM CT</span>
              </div>
              <div className="grid grid-cols-4 gap-3 md:gap-4">
                {[
                  { label: 'Days', value: countdown.days },
                  { label: 'Hours', value: countdown.hours },
                  { label: 'Minutes', value: countdown.minutes },
                  { label: 'Seconds', value: countdown.seconds }
                ].map((item) => (
                  <Card key={item.label} className="border-accent/20 bg-accent/5">
                    <CardContent className="p-4 text-center md:p-6">
                      <div className="font-bold text-3xl text-foreground md:text-5xl">{item.value}</div>
                      <div className="mt-1 text-muted-foreground text-xs md:text-sm">{item.label}</div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>
            
            <Card className="border-accent bg-accent/10">
              <CardContent className="flex items-center gap-3 p-4">
                <AlertCircle className="h-5 w-5 flex-shrink-0 text-accent" />
                <p className="text-balance text-left text-foreground text-sm md:text-base">
                  <strong className="text-accent">Week 1 starts soon —</strong> ship something public this week
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <div className="container mx-auto px-4 py-12">
        <div className="mx-auto max-w-5xl space-y-8">
          
          {/* What is This Section */}
          <Card>
            <CardHeader>
              <div className="flex items-start gap-4">
                <div className="rounded-lg bg-accent/10 p-3">
                  <Target className="h-6 w-6 text-accent" />
                </div>
                <div className="flex-1">
                  <CardTitle className="text-2xl">What is Spring into AI?</CardTitle>
                  <CardDescription className="mt-2">
                    A 5-week ship-every-week competition: build → publish → score → repeat
                  </CardDescription>
                </div>
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="leading-relaxed text-foreground">
                <strong>Spring into AI</strong> (also known as <strong>AI Build Sprint</strong>) is a 5-week intensive competition where you ship in public, learn fast, and stack reps. Every week, you build something related to the theme, publish it with documentation, and share your work to earn points.
              </p>
              <div className="flex items-center gap-2 rounded-lg bg-muted p-4">
                <Trophy className="h-5 w-5 text-accent" />
                <p className="text-foreground text-sm">
                  <strong>Medals to top 3 builders</strong> • Total points wins • Tie-breaker: random spinner
                </p>
              </div>
            </CardContent>
          </Card>

          {/* Week 1 Theme */}
          <Card className="border-accent bg-accent/5">
            <CardHeader>
              <div className="flex items-start gap-4">
                <div className="rounded-lg bg-accent p-3">
                  <Zap className="h-6 w-6 text-accent-foreground" />
                </div>
                <div className="flex-1">
                  <CardTitle className="text-2xl">Week 1 Theme</CardTitle>
                  <CardDescription className="mt-2">
                    Your builds this week should focus on this theme to earn bonus points
                  </CardDescription>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <div className="rounded-lg border-accent/20 border bg-background p-6 text-center">
                <p className="font-semibold text-2xl text-foreground md:text-3xl">
                  Data visualization & interactions
                </p>
                <p className="mt-2 text-muted-foreground text-sm">
                  +10 bonus points if your build clearly operates within this theme
                </p>
              </div>
            </CardContent>
          </Card>

          {/* Weekly Cadence */}
          <Card>
            <CardHeader>
              <div className="flex items-start gap-4">
                <div className="rounded-lg bg-accent/10 p-3">
                  <Calendar className="h-6 w-6 text-accent" />
                </div>
                <div className="flex-1">
                  <CardTitle className="text-2xl">Weekly Cadence</CardTitle>
                  <CardDescription className="mt-2">
                    Follow this schedule every week for 5 weeks
                  </CardDescription>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {[
                  { day: 'Monday', time: '8:00 AM CT', event: 'Kickoff post', icon: AlertCircle },
                  { day: 'Monday', time: '8:00 AM CT', event: 'Theme drops', icon: Zap },
                  { day: 'Mon-Sun', time: '8:00 AM - 11:59 PM CT', event: 'Build window (full week)', icon: Code2 },
                  { day: 'Sunday', time: '11:59 PM CT', event: 'Submission deadline', icon: Clock },
                  { day: 'Monday', time: '12:00 PM CT', event: 'Scoreboard update', icon: Trophy },
                  { day: 'Monday', time: '12:05 PM CT', event: 'Slacker board + coffee debts', icon: AlertCircle }
                ].map((item, idx) => (
                  <div key={idx} className="flex items-start gap-3 rounded-lg border border-border bg-card p-4">
                    <item.icon className="mt-0.5 h-5 w-5 flex-shrink-0 text-accent" />
                    <div className="flex-1">
                      <div className="flex flex-wrap items-baseline gap-2">
                        <span className="font-semibold text-foreground">{item.day}</span>
                        <span className="text-muted-foreground text-sm">{item.time}</span>
                      </div>
                      <p className="mt-1 text-foreground text-sm">{item.event}</p>
                    </div>
                  </div>
                ))}
              </div>
              <p className="mt-4 text-muted-foreground text-sm">
                You can build <strong>one app or multiple apps</strong> in a week.
              </p>
            </CardContent>
          </Card>

          {/* Weekly Checklist */}
          <Card className="border-accent/30">
            <CardHeader>
              <div className="flex items-start gap-4">
                <div className="rounded-lg bg-accent/10 p-3">
                  <CheckCircle2 className="h-6 w-6 text-accent" />
                </div>
                <div className="flex-1">
                  <CardTitle className="text-2xl">Weekly Checklist</CardTitle>
                  <CardDescription className="mt-2">
                    Copy this to track your progress throughout the week
                  </CardDescription>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="rounded-lg border border-border bg-muted/50 p-4 font-mono text-sm">
                  <pre className="whitespace-pre-wrap text-foreground">
{`🚀 Week 1 Checklist - Spring into AI

📋 Build & Ship:
[ ] Build app(s) related to: Data visualization & interactions
[ ] Create public GitHub repo with README.md
[ ] Add screenshot to repo (/screenshots or /assets or in README)
[ ] Deploy to publicly accessible URL
[ ] Test the hosted app works (provide guest access if login required)

📝 Content Creation (pick at least one):
[ ] LinkedIn post (5 pts each)
[ ] YouTube video 5+ min with PiP (15 pts each)
[ ] Blog post (2 pts each)
[ ] Substack post (2 pts each)

✅ README Requirements:
[ ] 1-2 sentence description of what it is
[ ] Instructions on how to run it
[ ] Link to live hosted app
[ ] Screenshot included

🎯 Bonus Opportunities:
[ ] Build clearly operates within the week's theme (+10 pts)
[ ] Reference another competitor's work (+10 pts)

📤 Submit by Sunday 11:59 PM CT
Share your work for scoring!`}
                  </pre>
                </div>
                <Button onClick={copyChecklist} className="w-full bg-accent text-accent-foreground hover:bg-accent/90">
                  <Copy className="mr-2 h-4 w-4" />
                  Copy Checklist
                </Button>
              </div>
            </CardContent>
          </Card>

          {/* Score Calculator */}
          <Card className="border-accent/30">
            <CardHeader>
              <div className="flex items-start gap-4">
                <div className="rounded-lg bg-accent p-3">
                  <Trophy className="h-6 w-6 text-accent-foreground" />
                </div>
                <div className="flex-1">
                  <CardTitle className="text-2xl">Score Calculator</CardTitle>
                  <CardDescription className="mt-2">
                    Calculate your weekly points before submitting
                  </CardDescription>
                </div>
              </div>
            </CardHeader>
            <CardContent className="space-y-6">
              {/* Content Inputs */}
              <div className="space-y-4">
                <h3 className="font-semibold text-foreground">Content Published</h3>
                <div className="grid gap-4 sm:grid-cols-2">
                  <div className="space-y-2">
                    <Label htmlFor="linkedin" className="flex items-center gap-2">
                      <Linkedin className="h-4 w-4 text-accent" />
                      LinkedIn Posts (5 pts each)
                    </Label>
                    <Input
                      id="linkedin"
                      type="number"
                      min="0"
                      value={linkedinPosts}
                      onChange={(e) => setLinkedinPosts(Number(e.target.value))}
                      className="bg-background"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="youtube" className="flex items-center gap-2">
                      <Video className="h-4 w-4 text-accent" />
                      YouTube Videos (15 pts each)
                    </Label>
                    <Input
                      id="youtube"
                      type="number"
                      min="0"
                      value={youtubePosts}
                      onChange={(e) => setYoutubePosts(Number(e.target.value))}
                      className="bg-background"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="blog" className="flex items-center gap-2">
                      <FileText className="h-4 w-4 text-accent" />
                      Blog Posts (2 pts each)
                    </Label>
                    <Input
                      id="blog"
                      type="number"
                      min="0"
                      value={blogPosts}
                      onChange={(e) => setBlogPosts(Number(e.target.value))}
                      className="bg-background"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="substack" className="flex items-center gap-2">
                      <FileText className="h-4 w-4 text-accent" />
                      Substack Posts (2 pts each)
                    </Label>
                    <Input
                      id="substack"
                      type="number"
                      min="0"
                      value={substackPosts}
                      onChange={(e) => setSubstackPosts(Number(e.target.value))}
                      className="bg-background"
                    />
                  </div>
                </div>
              </div>

              <Separator />

              {/* Code Multiplier */}
              <div className="space-y-4">
                <h3 className="font-semibold text-foreground">Code Multiplier</h3>
                <div className="space-y-3">
                  <div className="flex items-center justify-between rounded-lg border border-border bg-card p-4">
                    <Label htmlFor="repo" className="flex items-center gap-2 text-base">
                      <Github className="h-4 w-4 text-accent" />
                      Public Repository
                    </Label>
                    <Switch
                      id="repo"
                      checked={hasPublicRepo}
                      onCheckedChange={setHasPublicRepo}
                    />
                  </div>
                  <div className="flex items-center justify-between rounded-lg border border-border bg-card p-4">
                    <Label htmlFor="hosted" className="flex items-center gap-2 text-base">
                      <Globe className="h-4 w-4 text-accent" />
                      Hosted App (publicly accessible URL)
                    </Label>
                    <Switch
                      id="hosted"
                      checked={hasHostedApp}
                      onCheckedChange={setHasHostedApp}
                    />
                  </div>
                </div>
                <div className="rounded-lg bg-muted p-4 text-sm">
                  <p className="text-foreground">
                    <strong>Multiplier: {score.multiplier}x</strong>
                  </p>
                  <ul className="mt-2 space-y-1 text-muted-foreground">
                    <li>• No public code: <strong className="text-destructive">0x</strong> (nullifies score)</li>
                    <li>• Public repo only: <strong>1x</strong></li>
                    <li>• Public repo + hosted app: <strong className="text-accent">2x</strong></li>
                  </ul>
                </div>
              </div>

              <Separator />

              {/* Bonus Points */}
              <div className="space-y-4">
                <h3 className="font-semibold text-foreground">Bonus Points</h3>
                <div className="space-y-3">
                  <div className="flex items-center justify-between rounded-lg border border-border bg-card p-4">
                    <Label htmlFor="theme" className="flex items-center gap-2 text-base">
                      <Zap className="h-4 w-4 text-accent" />
                      Theme Aligned (+10 pts)
                    </Label>
                    <Switch
                      id="theme"
                      checked={isThemeAligned}
                      onCheckedChange={setIsThemeAligned}
                    />
                  </div>
                  <div className="flex items-center justify-between rounded-lg border border-border bg-card p-4">
                    <Label htmlFor="reference" className="flex items-center gap-2 text-base">
                      <Users className="h-4 w-4 text-accent" />
                      References Competitor (+10 pts)
                    </Label>
                    <Switch
                      id="reference"
                      checked={referencesCompetitor}
                      onCheckedChange={setReferencesCompetitor}
                    />
                  </div>
                </div>
              </div>

              <Separator />

              {/* Score Breakdown */}
              <div className="space-y-3 rounded-lg border-2 border-accent bg-accent/5 p-6">
                <h3 className="font-semibold text-foreground text-lg">Score Breakdown</h3>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Content Points:</span>
                    <span className="font-medium text-foreground">{score.contentPoints} pts</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Bonus Points:</span>
                    <span className="font-medium text-foreground">{score.bonusPoints} pts</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Base Score:</span>
                    <span className="font-medium text-foreground">{score.baseScore} pts</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Multiplier:</span>
                    <span className="font-medium text-foreground">{score.multiplier}x</span>
                  </div>
                  <Separator />
                  <div className="flex justify-between text-lg">
                    <span className="font-semibold text-foreground">Total Score:</span>
                    <span className="font-bold text-2xl text-accent">{score.totalScore}</span>
                  </div>
                </div>
                {score.multiplier === 0 && (
                  <div className="mt-3 flex items-start gap-2 rounded-lg bg-destructive/10 p-3 text-destructive">
                    <AlertCircle className="mt-0.5 h-4 w-4 flex-shrink-0" />
                    <p className="text-sm">
                      <strong>Warning:</strong> Without a public repo, your score will be nullified (0x multiplier)
                    </p>
                  </div>
                )}
              </div>
            </CardContent>
          </Card>

          {/* Detailed Rules */}
          <Card>
            <CardHeader>
              <div className="flex items-start gap-4">
                <div className="rounded-lg bg-accent/10 p-3">
                  <FileText className="h-6 w-6 text-accent" />
                </div>
                <div className="flex-1">
                  <CardTitle className="text-2xl">Detailed Rules</CardTitle>
                  <CardDescription className="mt-2">
                    Everything you need to know about scoring and requirements
                  </CardDescription>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <Accordion type="multiple" className="w-full">
                <AccordionItem value="delivery">
                  <AccordionTrigger className="text-left text-foreground hover:text-accent">
                    <div className="flex items-center gap-3">
                      <Share2 className="h-5 w-5 text-accent" />
                      <span>Delivery Rules</span>
                    </div>
                  </AccordionTrigger>
                  <AccordionContent className="space-y-3 text-foreground">
                    <p>
                      A <strong>delivery</strong> means you published at least one piece of content that week and shared it for scoring.
                    </p>
                    <div className="rounded-lg bg-destructive/10 p-4 text-destructive">
                      <p className="font-semibold">If you do not deliver:</p>
                      <ul className="mt-2 list-inside list-disc space-y-1 text-sm">
                        <li>You owe everyone coffee</li>
                        <li>You go on the Slacker Board</li>
                      </ul>
                    </div>
                  </AccordionContent>
                </AccordionItem>

                <AccordionItem value="content">
                  <AccordionTrigger className="text-left text-foreground hover:text-accent">
                    <div className="flex items-center gap-3">
                      <FileText className="h-5 w-5 text-accent" />
                      <span>Content Points</span>
                    </div>
                  </AccordionTrigger>
                  <AccordionContent className="space-y-3 text-foreground">
                    <p>Points per published piece:</p>
                    <div className="grid gap-2 sm:grid-cols-2">
                      <div className="flex items-center gap-2 rounded-lg bg-muted p-3">
                        <Linkedin className="h-4 w-4 text-accent" />
                        <span className="text-sm">LinkedIn: <strong>5 pts</strong></span>
                      </div>
                      <div className="flex items-center gap-2 rounded-lg bg-muted p-3">
                        <Video className="h-4 w-4 text-accent" />
                        <span className="text-sm">YouTube (≥5 min): <strong>15 pts</strong></span>
                      </div>
                      <div className="flex items-center gap-2 rounded-lg bg-muted p-3">
                        <FileText className="h-4 w-4 text-accent" />
                        <span className="text-sm">Blog: <strong>2 pts</strong></span>
                      </div>
                      <div className="flex items-center gap-2 rounded-lg bg-muted p-3">
                        <FileText className="h-4 w-4 text-accent" />
                        <span className="text-sm">Substack: <strong>2 pts</strong></span>
                      </div>
                    </div>
                  </AccordionContent>
                </AccordionItem>

                <AccordionItem value="multiplier">
                  <AccordionTrigger className="text-left text-foreground hover:text-accent">
                    <div className="flex items-center gap-3">
                      <Code2 className="h-5 w-5 text-accent" />
                      <span>Code Multiplier</span>
                    </div>
                  </AccordionTrigger>
                  <AccordionContent className="space-y-3 text-foreground">
                    <p>Your content points are multiplied based on your code:</p>
                    <div className="space-y-2">
                      <div className="rounded-lg border-l-4 border-destructive bg-destructive/10 p-3">
                        <p className="font-semibold text-destructive">No public code: 0x</p>
                        <p className="text-destructive text-sm">Nullifies your entire score</p>
                      </div>
                      <div className="rounded-lg border-l-4 border-muted-foreground bg-muted p-3">
                        <p className="font-semibold">Public repo only: 1x</p>
                      </div>
                      <div className="rounded-lg border-l-4 border-accent bg-accent/10 p-3">
                        <p className="font-semibold text-accent">Public repo + hosted app: 2x</p>
                        <p className="text-sm">'Hosted' means publicly accessible URL</p>
                      </div>
                    </div>
                    <p className="text-muted-foreground text-sm">
                      If login is required, provide test credentials or a guest link.
                    </p>
                  </AccordionContent>
                </AccordionItem>

                <AccordionItem value="repo">
                  <AccordionTrigger className="text-left text-foreground hover:text-accent">
                    <div className="flex items-center gap-3">
                      <Github className="h-5 w-5 text-accent" />
                      <span>Repository Requirements</span>
                    </div>
                  </AccordionTrigger>
                  <AccordionContent className="space-y-3 text-foreground">
                    <p>To be eligible for the code multiplier, your repo must include:</p>
                    <div className="space-y-2">
                      <div className="flex items-start gap-2 rounded-lg bg-muted p-3">
                        <CheckCircle2 className="mt-0.5 h-4 w-4 flex-shrink-0 text-accent" />
                        <div>
                          <p className="font-semibold text-sm">Public repository on GitHub</p>
                        </div>
                      </div>
                      <div className="flex items-start gap-2 rounded-lg bg-muted p-3">
                        <CheckCircle2 className="mt-0.5 h-4 w-4 flex-shrink-0 text-accent" />
                        <div>
                          <p className="font-semibold text-sm">README.md at root with:</p>
                          <ul className="mt-1 list-inside list-disc space-y-1 text-muted-foreground text-sm">
                            <li>What it is (1–2 sentences)</li>
                            <li>How to run it</li>
                            <li>Link to live app (if hosted)</li>
                          </ul>
                        </div>
                      </div>
                      <div className="flex items-start gap-2 rounded-lg bg-muted p-3">
                        <CheckCircle2 className="mt-0.5 h-4 w-4 flex-shrink-0 text-accent" />
                        <div>
                          <p className="font-semibold text-sm">Screenshot required</p>
                          <p className="text-muted-foreground text-sm">In README and/or /screenshots or /assets folder</p>
                        </div>
                      </div>
                    </div>
                    <div className="rounded-lg bg-muted p-4 text-sm">
                      <p className="font-semibold text-foreground">About Forks:</p>
                      <p className="mt-1 text-muted-foreground">
                        Forks are allowed but must be <strong>meaningfully modified</strong>. Trivial reskins or config-only changes may be scored as 0x.
                      </p>
                    </div>
                  </AccordionContent>
                </AccordionItem>

                <AccordionItem value="youtube">
                  <AccordionTrigger className="text-left text-foreground hover:text-accent">
                    <div className="flex items-center gap-3">
                      <Video className="h-5 w-5 text-accent" />
                      <span>YouTube Requirements</span>
                    </div>
                  </AccordionTrigger>
                  <AccordionContent className="space-y-3 text-foreground">
                    <p>YouTube videos <strong>only count</strong> if all of these are true:</p>
                    <div className="space-y-2">
                      <div className="flex items-start gap-2 rounded-lg bg-muted p-3">
                        <CheckCircle2 className="mt-0.5 h-4 w-4 flex-shrink-0 text-accent" />
                        <p className="text-sm">Channel name contains your first or last name</p>
                      </div>
                      <div className="flex items-start gap-2 rounded-lg bg-muted p-3">
                        <CheckCircle2 className="mt-0.5 h-4 w-4 flex-shrink-0 text-accent" />
                        <p className="text-sm">Minimum length: <strong>5 minutes</strong></p>
                      </div>
                      <div className="flex items-start gap-2 rounded-lg bg-muted p-3">
                        <CheckCircle2 className="mt-0.5 h-4 w-4 flex-shrink-0 text-accent" />
                        <div>
                          <p className="font-semibold text-sm">Picture-in-picture (PiP) required:</p>
                          <ul className="mt-1 list-inside list-disc space-y-1 text-muted-foreground text-sm">
                            <li>Camera visible for entire video</li>
                            <li>Screen share allowed</li>
                            <li>If PiP drops out for more than single-digit percentage: <strong className="text-destructive">score is 0</strong></li>
                          </ul>
                        </div>
                      </div>
                    </div>
                  </AccordionContent>
                </AccordionItem>

                <AccordionItem value="bonus">
                  <AccordionTrigger className="text-left text-foreground hover:text-accent">
                    <div className="flex items-center gap-3">
                      <Award className="h-5 w-5 text-accent" />
                      <span>Bonus Points</span>
                    </div>
                  </AccordionTrigger>
                  <AccordionContent className="space-y-3 text-foreground">
                    <p>Earn additional points before your multiplier is applied:</p>
                    <div className="space-y-2">
                      <div className="rounded-lg border-l-4 border-accent bg-accent/10 p-3">
                        <p className="font-semibold text-accent">+10 pts: Theme Aligned</p>
                        <p className="text-sm">Build clearly operates within the week's theme</p>
                      </div>
                      <div className="rounded-lg border-l-4 border-accent bg-accent/10 p-3">
                        <p className="font-semibold text-accent">+10 pts: References Competitor</p>
                        <p className="text-sm">Reference another competitor's work in your build or content</p>
                      </div>
                    </div>
                  </AccordionContent>
                </AccordionItem>
              </Accordion>
            </CardContent>
          </Card>

          {/* Footer Note */}
          <Card className="border-accent/30 bg-accent/5">
            <CardContent className="p-6 text-center">
              <div className="mx-auto flex max-w-2xl items-start gap-3">
                <AlertCircle className="mt-1 h-5 w-5 flex-shrink-0 text-accent" />
                <p className="text-balance text-foreground leading-relaxed">
                  <strong>Remember:</strong> If it's not shared, it won't be scored. Publish it, share it, we'll score it consistently.
                </p>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
