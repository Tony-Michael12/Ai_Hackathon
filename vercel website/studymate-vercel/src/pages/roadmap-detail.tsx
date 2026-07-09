import { Link } from "wouter";
import { useRoadmaps, RoadmapNode as NodeType } from "@/lib/store";
import { Button } from "@/components/ui/button";
import { ArrowLeft, CheckCircle2, Circle, ChevronDown, ChevronRight } from "lucide-react";
import { useState } from "react";
import { cn } from "@/lib/utils";
import { Progress } from "@/components/ui/progress";

export function RoadmapDetail({ id }: { id: string }) {
  const { roadmaps, toggleNode } = useRoadmaps();
  const roadmap = roadmaps.find(r => r.id === id);

  if (!roadmap) return <div className="p-8">Roadmap not found</div>;

  return (
    <div className="max-w-4xl mx-auto space-y-8 animate-in fade-in duration-500 pb-20">
      <Link href="/roadmaps">
        <Button variant="ghost" size="sm" className="gap-2 -ml-3">
          <ArrowLeft className="w-4 h-4" /> Back to Roadmaps
        </Button>
      </Link>

      <div className="bg-card border rounded-2xl p-6 md:p-8 shadow-sm">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-8">
          <div>
            <div className="px-2 py-1 bg-secondary/50 text-secondary-foreground text-xs font-medium rounded w-fit mb-3">
              {roadmap.field}
            </div>
            <h1 className="text-3xl font-bold text-foreground mb-2">{roadmap.title}</h1>
            <p className="text-muted-foreground">{roadmap.description}</p>
          </div>
          <div className="w-full md:w-48 shrink-0">
            <div className="flex justify-between items-center mb-2">
              <span className="text-sm font-medium text-foreground">Completion</span>
              <span className="text-sm font-bold text-primary">{roadmap.progress}%</span>
            </div>
            <Progress value={roadmap.progress} className="h-3 rounded-full" />
          </div>
        </div>

        <div className="pt-6 border-t border-border">
          <h2 className="text-xl font-bold mb-6">Learning Path</h2>
          <div className="pl-2">
            <TreeNode node={roadmap.root} roadmapId={roadmap.id} toggleNode={toggleNode} depth={0} />
          </div>
        </div>
      </div>
    </div>
  );
}

function TreeNode({ 
  node, 
  roadmapId, 
  toggleNode, 
  depth 
}: { 
  node: NodeType, 
  roadmapId: string, 
  toggleNode: (r: string, n: string) => void,
  depth: number
}) {
  const [expanded, setExpanded] = useState(true);
  const hasChildren = node.children && node.children.length > 0;

  return (
    <div className="relative">
      {/* Connecting line */}
      {depth > 0 && (
        <div className="absolute left-[-1.5rem] top-[-1rem] bottom-0 w-[2px] bg-border" />
      )}
      
      <div className={cn(
        "flex items-start gap-3 py-3 relative z-10",
        depth === 0 ? "mb-2" : ""
      )}>
        {/* Horizontal connector branch */}
        {depth > 0 && (
          <div className="absolute left-[-1.5rem] top-7 w-[1.5rem] h-[2px] bg-border" />
        )}

        <button 
          onClick={() => toggleNode(roadmapId, node.id)}
          className="mt-1 shrink-0 bg-background rounded-full z-10 hover:scale-110 transition-transform"
        >
          {node.completed ? (
            <CheckCircle2 className="w-6 h-6 text-primary" />
          ) : (
            <Circle className="w-6 h-6 text-muted-foreground/40" />
          )}
        </button>
        
        <div className={cn(
          "flex-1 border rounded-xl p-4 transition-colors",
          node.completed ? "bg-primary/5 border-primary/20" : "bg-card border-border hover:border-primary/30"
        )}>
          <div 
            className="flex items-center justify-between cursor-pointer"
            onClick={() => hasChildren && setExpanded(!expanded)}
          >
            <div>
              <h3 className={cn(
                "font-semibold text-lg",
                node.completed ? "text-primary line-through opacity-80" : "text-foreground"
              )}>
                {node.title}
              </h3>
              <p className="text-sm text-muted-foreground mt-1">{node.description}</p>
            </div>
            {hasChildren && (
              <Button variant="ghost" size="icon" className="shrink-0">
                {expanded ? <ChevronDown className="w-4 h-4" /> : <ChevronRight className="w-4 h-4" />}
              </Button>
            )}
          </div>
        </div>
      </div>

      {hasChildren && expanded && (
        <div className="ml-6 relative">
          {node.children.map(child => (
            <TreeNode 
              key={child.id} 
              node={child} 
              roadmapId={roadmapId} 
              toggleNode={toggleNode} 
              depth={depth + 1} 
            />
          ))}
        </div>
      )}
    </div>
  );
}
