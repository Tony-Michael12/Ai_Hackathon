import { useState } from "react";
import { Link } from "wouter";
import { useMaterials } from "@/lib/store";
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger, DialogFooter } from "@/components/ui/dialog";
import { FileText, Plus, Search, Trash2, FileUp, Loader2, Sparkles } from "lucide-react";

export function MaterialsList() {
  const { materials, addMaterial, deleteMaterial } = useMaterials();
  const [search, setSearch] = useState("");
  const [isUploading, setIsUploading] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  
  const [uploadData, setUploadData] = useState({ title: "", subject: "", content: "" });

  const filtered = materials.filter(m => 
    m.title.toLowerCase().includes(search.toLowerCase()) || 
    m.subject.toLowerCase().includes(search.toLowerCase())
  );

  const handleUpload = async () => {
    if (!uploadData.title) return;
    setIsUploading(true);
    await addMaterial({
      title: uploadData.title,
      subject: uploadData.subject || "General",
      type: 'text'
    });
    setIsUploading(false);
    setIsOpen(false);
    setUploadData({ title: "", subject: "", content: "" });
  };

  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Study Materials</h1>
          <p className="text-muted-foreground mt-1">Upload notes, PDFs, or paste text to generate study aids.</p>
        </div>
        
        <Dialog open={isOpen} onOpenChange={setIsOpen}>
          <DialogTrigger asChild>
            <Button className="gap-2 shrink-0">
              <Plus className="w-4 h-4" />
              New Material
            </Button>
          </DialogTrigger>
          <DialogContent className="sm:max-w-[500px]">
            <DialogHeader>
              <DialogTitle>Add Study Material</DialogTitle>
              <DialogDescription>
                Upload a file or paste your notes. Our AI will summarize it and generate flashcards.
              </DialogDescription>
            </DialogHeader>
            <div className="space-y-4 py-4">
              <div className="space-y-2">
                <label className="text-sm font-medium">Title</label>
                <Input 
                  placeholder="e.g. Chapter 4: Cell Division" 
                  value={uploadData.title}
                  onChange={e => setUploadData({...uploadData, title: e.target.value})}
                />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium">Subject</label>
                <Input 
                  placeholder="e.g. Biology 101" 
                  value={uploadData.subject}
                  onChange={e => setUploadData({...uploadData, subject: e.target.value})}
                />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium">Content / Notes</label>
                <Textarea 
                  placeholder="Paste your notes here..." 
                  className="min-h-[120px]"
                  value={uploadData.content}
                  onChange={e => setUploadData({...uploadData, content: e.target.value})}
                />
                <div className="flex items-center gap-2 mt-2 pt-2 border-t text-sm text-muted-foreground">
                  <FileUp className="w-4 h-4" />
                  <span>Or <span className="text-primary font-medium cursor-pointer">browse for a file</span> (Mock only)</span>
                </div>
              </div>
            </div>
            <DialogFooter>
              <Button variant="outline" onClick={() => setIsOpen(false)}>Cancel</Button>
              <Button onClick={handleUpload} disabled={isUploading || !uploadData.title} className="gap-2">
                {isUploading ? <Loader2 className="w-4 h-4 animate-spin" /> : <Sparkles className="w-4 h-4" />}
                {isUploading ? "Processing..." : "Generate Insights"}
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </div>

      <div className="relative max-w-md">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
        <Input 
          placeholder="Search materials..." 
          className="pl-9"
          value={search}
          onChange={e => setSearch(e.target.value)}
        />
      </div>

      {filtered.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map(material => (
            <Card key={material.id} className="flex flex-col hover:border-primary/40 transition-colors group">
              <CardHeader className="pb-3 flex-row items-start justify-between space-y-0">
                <div className="space-y-1">
                  <div className="px-2 py-1 bg-secondary/50 text-secondary-foreground text-xs font-medium rounded w-fit mb-2">
                    {material.subject}
                  </div>
                  <CardTitle className="line-clamp-2 leading-tight">{material.title}</CardTitle>
                </div>
                <div className="p-2 bg-primary/5 text-primary rounded-lg shrink-0">
                  <FileText className="w-5 h-5" />
                </div>
              </CardHeader>
              <CardContent className="flex-1 text-sm text-muted-foreground pb-2">
                <p>Uploaded {new Date(material.uploadedAt).toLocaleDateString()}</p>
                <div className="flex gap-4 mt-4 text-xs font-medium text-foreground">
                  <span>{material.flashcards?.length || 0} Flashcards</span>
                  <span>{material.exam?.length > 0 ? "1 Exam" : "No Exams"}</span>
                </div>
              </CardContent>
              <CardFooter className="pt-2 border-t bg-muted/20 flex justify-between items-center gap-2">
                <Button variant="ghost" size="sm" asChild className="text-primary hover:text-primary hover:bg-primary/10 -ml-2">
                  <Link href={`/materials/${material.id}`}>Open Material</Link>
                </Button>
                <Button 
                  variant="ghost" 
                  size="icon" 
                  className="text-muted-foreground hover:text-destructive hover:bg-destructive/10 opacity-0 group-hover:opacity-100 transition-opacity"
                  onClick={(e) => {
                    e.preventDefault();
                    deleteMaterial(material.id);
                  }}
                >
                  <Trash2 className="w-4 h-4" />
                </Button>
              </CardFooter>
            </Card>
          ))}
        </div>
      ) : (
        <div className="text-center py-20 bg-muted/10 rounded-2xl border border-dashed">
          <FileText className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
          <h3 className="text-lg font-semibold text-foreground mb-1">No materials found</h3>
          <p className="text-muted-foreground">Try adjusting your search or upload something new.</p>
        </div>
      )}
    </div>
  );
}
