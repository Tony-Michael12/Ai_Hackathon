import { Link } from "wouter";
import { useMockStore } from "@/lib/store";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { BookOpen, Map, PlayCircle, Plus, FileText, ArrowRight } from "lucide-react";
import logo from "@/assets/logo.png";

export function Dashboard() {
  const { user, materials, roadmaps } = useMockStore();
  const recentMaterials = materials.slice(0, 3);
  const activeRoadmaps = roadmaps.filter(r => r.progress > 0 && r.progress < 100);

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Welcome back, {user?.name.split(' ')[0]}</h1>
          <p className="text-muted-foreground mt-1">Ready to crush your study goals today?</p>
        </div>
        <div className="flex items-center gap-3">
          <Button asChild className="gap-2">
            <Link href="/materials">
              <Plus className="w-4 h-4" />
              Upload Material
            </Link>
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card className="bg-primary/5 border-primary/20 shadow-none">
          <CardHeader className="pb-2">
            <CardTitle className="text-lg flex items-center gap-2 text-primary">
              <BookOpen className="w-5 h-5" />
              Materials
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-3xl font-bold text-foreground">{materials.length}</p>
            <p className="text-sm text-muted-foreground mt-1">Saved study resources</p>
          </CardContent>
        </Card>
        
        <Card className="bg-secondary/30 border-secondary shadow-none">
          <CardHeader className="pb-2">
            <CardTitle className="text-lg flex items-center gap-2 text-secondary-foreground">
              <Map className="w-5 h-5" />
              Roadmaps
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-3xl font-bold text-foreground">{roadmaps.length}</p>
            <p className="text-sm text-muted-foreground mt-1">Active learning paths</p>
          </CardContent>
        </Card>

        <Card className="bg-accent/50 border-accent shadow-none">
          <CardHeader className="pb-2">
            <CardTitle className="text-lg flex items-center gap-2 text-accent-foreground">
              <PlayCircle className="w-5 h-5" />
              Study Streak
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-3xl font-bold text-foreground">4 Days</p>
            <p className="text-sm text-muted-foreground mt-1">Keep it up!</p>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-bold">Recent Materials</h2>
            <Link href="/materials">
              <span className="text-sm text-primary hover:underline cursor-pointer flex items-center gap-1">
                View all <ArrowRight className="w-3 h-3" />
              </span>
            </Link>
          </div>
          
          {recentMaterials.length > 0 ? (
            <div className="space-y-3">
              {recentMaterials.map((m) => (
                <Link key={m.id} href={`/materials/${m.id}`}>
                  <Card className="cursor-pointer hover:border-primary/50 transition-colors border-border/50">
                    <CardContent className="p-4 flex items-center gap-4">
                      <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center text-primary shrink-0">
                        <FileText className="w-5 h-5" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <h3 className="font-semibold text-foreground truncate">{m.title}</h3>
                        <p className="text-sm text-muted-foreground">{m.subject}</p>
                      </div>
                      <Button variant="ghost" size="icon" className="shrink-0 text-muted-foreground">
                        <ArrowRight className="w-4 h-4" />
                      </Button>
                    </CardContent>
                  </Card>
                </Link>
              ))}
            </div>
          ) : (
            <Card className="border-dashed bg-transparent shadow-none text-center p-8">
              <div className="mx-auto w-12 h-12 bg-muted rounded-full flex items-center justify-center mb-4">
                <img src={logo} alt="Bot" className="w-6 h-6 opacity-50 grayscale" />
              </div>
              <p className="text-muted-foreground text-sm">No materials yet. Upload your first document to generate summaries and flashcards.</p>
            </Card>
          )}
        </div>

        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-bold">Active Roadmaps</h2>
            <Link href="/roadmaps">
              <span className="text-sm text-primary hover:underline cursor-pointer flex items-center gap-1">
                View all <ArrowRight className="w-3 h-3" />
              </span>
            </Link>
          </div>

          {activeRoadmaps.length > 0 ? (
            <div className="space-y-3">
              {activeRoadmaps.map((r) => (
                <Link key={r.id} href={`/roadmaps/${r.id}`}>
                  <Card className="cursor-pointer hover:border-primary/50 transition-colors border-border/50">
                    <CardContent className="p-5 space-y-4">
                      <div className="flex justify-between items-start mb-2">
                        <div>
                          <h3 className="font-semibold text-foreground">{r.title}</h3>
                          <p className="text-sm text-muted-foreground">{r.field}</p>
                        </div>
                        <span className="text-sm font-bold text-primary bg-primary/10 px-2 py-1 rounded-md">{r.progress}%</span>
                      </div>
                      <Progress value={r.progress} className="h-2" />
                    </CardContent>
                  </Card>
                </Link>
              ))}
            </div>
          ) : (
            <Card className="border-dashed bg-transparent shadow-none text-center p-8">
              <div className="mx-auto w-12 h-12 bg-muted rounded-full flex items-center justify-center mb-4">
                <Map className="w-6 h-6 text-muted-foreground" />
              </div>
              <p className="text-muted-foreground text-sm mb-4">Generate a personalized learning roadmap to guide your studies.</p>
              <Button variant="outline" asChild>
                <Link href="/roadmaps">Create Roadmap</Link>
              </Button>
            </Card>
          )}
        </div>
      </div>
    </div>
  );
}
