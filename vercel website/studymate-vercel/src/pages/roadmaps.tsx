import { useState } from "react";
import { Link, useLocation } from "wouter";
import { useRoadmaps } from "@/lib/store";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Progress } from "@/components/ui/progress";
import { Map, Plus, Search, ArrowRight, Loader2, Sparkles } from "lucide-react";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger, DialogFooter } from "@/components/ui/dialog";

export function RoadmapsList() {
  const { roadmaps, generateRoadmap } = useRoadmaps();
  const [search, setSearch] = useState("");
  const [isOpen, setIsOpen] = useState(false);
  const [field, setField] = useState("");
  const [isGenerating, setIsGenerating] = useState(false);
  const [_, setLocation] = useLocation();

  const filtered = roadmaps.filter(r => 
    r.title.toLowerCase().includes(search.toLowerCase()) || 
    r.field.toLowerCase().includes(search.toLowerCase())
  );

  const handleGenerate = async () => {
    if (!field) return;
    setIsGenerating(true);
    const newRoadmap = await generateRoadmap(field);
    setIsGenerating(false);
    setIsOpen(false);
    setLocation(`/roadmaps/${newRoadmap.id}`);
  };

  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Learning Roadmaps</h1>
          <p className="text-muted-foreground mt-1">Structured, step-by-step guides for mastering any topic.</p>
        </div>
        
        <Dialog open={isOpen} onOpenChange={setIsOpen}>
          <DialogTrigger asChild>
            <Button className="gap-2 shrink-0 bg-secondary hover:bg-secondary/80 text-secondary-foreground">
              <Plus className="w-4 h-4" />
              New Roadmap
            </Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Generate Learning Roadmap</DialogTitle>
              <DialogDescription>
                What do you want to learn? Our AI will break it down into a structured, step-by-step path.
              </DialogDescription>
            </DialogHeader>
            <div className="py-4">
              <Input 
                placeholder="e.g. Cybersecurity, Machine Learning, UI Design" 
                value={field}
                onChange={e => setField(e.target.value)}
                className="h-12 text-lg"
              />
            </div>
            <DialogFooter>
              <Button variant="outline" onClick={() => setIsOpen(false)}>Cancel</Button>
              <Button onClick={handleGenerate} disabled={isGenerating || !field} className="gap-2 bg-primary">
                {isGenerating ? <Loader2 className="w-4 h-4 animate-spin" /> : <Sparkles className="w-4 h-4" />}
                {isGenerating ? "Building Path..." : "Generate Roadmap"}
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </div>

      <div className="relative max-w-md">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
        <Input 
          placeholder="Search roadmaps..." 
          className="pl-9"
          value={search}
          onChange={e => setSearch(e.target.value)}
        />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filtered.map(roadmap => (
          <Link key={roadmap.id} href={`/roadmaps/${roadmap.id}`}>
            <Card className="cursor-pointer hover:border-primary/50 hover:shadow-md transition-all h-full flex flex-col group">
              <CardContent className="p-6 flex-1 flex flex-col">
                <div className="w-12 h-12 bg-primary/10 text-primary rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                  <Map className="w-6 h-6" />
                </div>
                <div className="px-2 py-1 bg-secondary/30 text-secondary-foreground text-xs font-medium rounded w-fit mb-2">
                  {roadmap.field}
                </div>
                <h3 className="font-bold text-lg mb-1">{roadmap.title}</h3>
                <p className="text-sm text-muted-foreground line-clamp-2 mb-6 flex-1">{roadmap.description}</p>
                
                <div className="mt-auto pt-4 border-t">
                  <div className="flex justify-between items-center mb-2">
                    <span className="text-sm font-medium">Progress</span>
                    <span className="text-sm font-bold text-primary">{roadmap.progress}%</span>
                  </div>
                  <Progress value={roadmap.progress} className="h-2" />
                </div>
              </CardContent>
            </Card>
          </Link>
        ))}
        
        {/* Placeholder / CTA Card */}
        <Card 
          className="border-dashed border-2 bg-transparent hover:bg-muted/5 cursor-pointer transition-colors flex flex-col items-center justify-center text-center p-8 min-h-[280px]"
          onClick={() => setIsOpen(true)}
        >
          <div className="w-12 h-12 bg-muted rounded-full flex items-center justify-center mb-4">
            <Plus className="w-6 h-6 text-muted-foreground" />
          </div>
          <h3 className="font-semibold text-foreground mb-1">Create Custom Path</h3>
          <p className="text-sm text-muted-foreground">Ask the AI tutor to build a curriculum for anything.</p>
        </Card>
      </div>
    </div>
  );
}
