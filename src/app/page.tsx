"use client";

import * as React from "react";
import Link from "next/link";
import {
  Archive, Code, Copy, Download, Folder, GitFork, Leaf, LineChart, Lock, Menu, Moon, Package, ScrollText, Search, Settings, Shield, Smartphone, Sun, Terminal, TriangleAlert, Users, Wifi, X, File, FileText, FileEdit,
} from "lucide-react";

import { termuxCommands } from "@/lib/commands";
import type { Command } from "@/lib/types";
import { cn } from "@/lib/utils";
import { AiCommandSuggester } from "@/components/ai-command-suggester";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Sheet, SheetContent, SheetHeader, SheetTitle } from "@/components/ui/sheet";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip";
import { useToast } from "@/hooks/use-toast";


type IconMap = { [key: string]: React.ElementType };

const iconMap: IconMap = {
  Terminal, File, Lock, FileText, GitFork, Wifi, Settings, Archive, Users, Smartphone, Leaf, FileEdit, ScrollText, LineChart, Package,
};

const difficultyColors = {
  beginner: "bg-green-500/20 text-green-400 border-green-500/30",
  intermediate: "bg-yellow-500/20 text-yellow-400 border-yellow-500/30",
  advanced: "bg-red-500/20 text-red-400 border-red-500/30",
};

function CommandItem({ command }: { command: Command }) {
  const { toast } = useToast();
  const copyToClipboard = (text: string, type: string) => {
    navigator.clipboard.writeText(text);
    toast({
      title: `${type} copied!`,
      description: <code className="bg-muted text-foreground p-1 rounded-sm">{text}</code>,
    });
  };

  const difficultyClass = difficultyColors[command.difficulty] || "";

  return (
    <Card className="flex flex-col animate-in fade-in-50 slide-in-from-bottom-5 duration-500 relative">
      <CardHeader>
        <div className="flex justify-between items-start gap-4">
          <CardTitle className="font-headline text-primary text-xl">{command.title}</CardTitle>
          <Badge variant="outline" className={cn("whitespace-nowrap uppercase text-xs font-bold", difficultyClass)}>
            {command.difficulty}
          </Badge>
        </div>
        {command.syntax && (
          <CardDescription className="font-code text-accent !mt-4">
            Syntax: {command.syntax}
          </CardDescription>
        )}
      </CardHeader>
      <CardContent className="flex-grow">
        <div className="relative group">
          <pre className="bg-background rounded-md p-4 font-code text-primary overflow-x-auto">
            <code>{command.command}</code>
          </pre>
          <Button
            variant="ghost"
            size="icon"
            className="absolute top-2 right-2 h-7 w-7 opacity-0 group-hover:opacity-100 transition-opacity"
            onClick={() => copyToClipboard(command.command, "Command")}
          >
            <Copy className="h-4 w-4" />
          </Button>
        </div>
        <p className="text-muted-foreground mt-4">{command.description}</p>
        {command.warning && (
          <div className="mt-4 flex items-start gap-3 rounded-lg border border-yellow-500/30 bg-yellow-500/10 p-3 text-yellow-400">
            <TriangleAlert className="h-5 w-5 flex-shrink-0 mt-0.5" />
            <p className="text-sm">{command.warning}</p>
          </div>
        )}
        {command.examples && command.examples.length > 0 && (
          <div className="mt-4">
            <h4 className="font-semibold text-lg mb-2">Examples:</h4>
            <div className="space-y-2">
              {command.examples.map((ex, index) => (
                <div key={index} className="relative group bg-muted/50 rounded-md p-3 font-code text-sm">
                  <code>{ex}</code>
                  <Button
                    variant="ghost"
                    size="icon"
                    className="absolute top-1.5 right-1.5 h-7 w-7 opacity-0 group-hover:opacity-100 transition-opacity"
                    onClick={() => copyToClipboard(ex, "Example")}
                  >
                    <Copy className="h-4 w-4" />
                  </Button>
                </div>
              ))}
            </div>
          </div>
        )}
      </CardContent>
      {command.related && (
        <CardFooter>
          <p className="text-xs text-muted-foreground">
            <strong>Related:</strong> {command.related}
          </p>
        </CardFooter>
      )}
    </Card>
  );
}

function ThemeToggle() {
    const [isDarkMode, setIsDarkMode] = React.useState(true);

    React.useEffect(() => {
        setIsDarkMode(document.documentElement.classList.contains('dark'));
    }, []);

    const toggleTheme = () => {
        document.documentElement.classList.toggle('dark');
        setIsDarkMode(prev => !prev);
    };

    return (
        <Button
            variant="ghost"
            size="icon"
            onClick={toggleTheme}
            className="h-10 w-10 rounded-full bg-card/50 text-foreground backdrop-blur-sm hover:bg-card hover:text-primary"
        >
            {isDarkMode ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
            <span className="sr-only">Toggle theme</span>
        </Button>
    );
}

export default function CommandPage() {
  const [activeCategory, setActiveCategory] = React.useState("basic");
  const [searchTerm, setSearchTerm] = React.useState("");
  const [difficulty, setDifficulty] = React.useState<"all" | "beginner" | "intermediate" | "advanced">("all");
  const [isSheetOpen, setIsSheetOpen] = React.useState(false);

  const { toast } = useToast();

  const allCommands = React.useMemo(() => Object.values(termuxCommands).flatMap(cat => cat.commands.map(cmd => ({ ...cmd, category: cat.title, categoryIcon: cat.icon }))), []);
  
  const filteredCommands = React.useMemo(() => {
    let commands: (Command & { category?: string, categoryIcon?: string })[] = [];

    if (searchTerm.length > 1) {
      commands = allCommands.filter(cmd => 
        cmd.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        cmd.command.toLowerCase().includes(searchTerm.toLowerCase()) ||
        cmd.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
        (cmd.examples && cmd.examples.some(ex => ex.toLowerCase().includes(searchTerm.toLowerCase())))
      );
    } else {
      commands = termuxCommands[activeCategory]?.commands ?? [];
    }

    if (difficulty !== 'all') {
      return commands.filter(cmd => cmd.difficulty === difficulty);
    }

    return commands;
  }, [searchTerm, activeCategory, difficulty, allCommands]);

  const handleCategoryClick = (id: string) => {
    setActiveCategory(id);
    setSearchTerm("");
    setDifficulty("all");
    setIsSheetOpen(false);
  };
  
  const quickNavCategories = ["basic", "files", "permissions", "text", "git", "network", "system", "termux"];

  const activeCategoryData = termuxCommands[activeCategory];

  return (
    <div className="min-h-screen w-full bg-background font-body text-foreground">
        <div className="fixed top-4 right-4 z-50 flex items-center gap-2">
            <TooltipProvider>
                <Tooltip>
                    <TooltipTrigger asChild>
                        <Button
                            asChild
                            variant="ghost"
                            size="icon"
                            className="h-10 w-10 rounded-full bg-card/50 text-foreground backdrop-blur-sm hover:bg-card hover:text-primary"
                        >
                            <Link href="/admin/login">
                                <Shield className="h-5 w-5" />
                                <span className="sr-only">Admin Panel</span>
                            </Link>
                        </Button>
                    </TooltipTrigger>
                    <TooltipContent>
                        <p>Admin Panel</p>
                    </TooltipContent>
                </Tooltip>
            </TooltipProvider>
            <ThemeToggle />
        </div>

        <header className="text-center py-12 md:py-16 border-b-2 border-primary/20">
            <div className="inline-block p-4 bg-primary/10 rounded-full mb-4">
                <Terminal className="h-10 w-10 text-primary" />
            </div>
            <h1 className="font-headline text-4xl md:text-5xl font-bold text-primary">Termux Navigator</h1>
            <p className="text-lg md:text-xl text-muted-foreground mt-2">The Complete Termux & Linux Commands Guide</p>
            <div className="mt-6 flex justify-center flex-wrap gap-3 px-4">
                <Badge variant="secondary" className="py-2 px-4 text-sm"><Code className="mr-2 h-4 w-4"/>500+ Commands</Badge>
                <Badge variant="secondary" className="py-2 px-4 text-sm"><Folder className="mr-2 h-4 w-4"/>20+ Categories</Badge>
                <Badge variant="secondary" className="py-2 px-4 text-sm"><TriangleAlert className="mr-2 h-4 w-4"/>Common Warnings</Badge>
                <Badge variant="secondary" className="py-2 px-4 text-sm"><Copy className="mr-2 h-4 w-4"/>One-Click Copy</Badge>
            </div>
        </header>

        <div className="md:hidden sticky top-0 bg-background/80 backdrop-blur-lg z-10 p-4 border-b">
             <Button variant="outline" className="w-full justify-start text-lg" onClick={() => setIsSheetOpen(true)}>
                <Menu className="mr-2 h-5 w-5" />
                Browse Categories
            </Button>
        </div>

        <Sheet open={isSheetOpen} onOpenChange={setIsSheetOpen}>
            <SheetContent side="left" className="w-[300px] bg-card p-0">
                <SheetHeader className="p-4 border-b">
                    <SheetTitle className="text-primary font-headline text-2xl">Categories</SheetTitle>
                </SheetHeader>
                <div className="p-2 space-y-1">
                    {Object.entries(termuxCommands).map(([id, category]) => {
                        const Icon = iconMap[category.icon];
                        return (
                            <Button
                                key={id}
                                variant={activeCategory === id && !searchTerm ? 'secondary' : 'ghost'}
                                className="w-full justify-start"
                                onClick={() => handleCategoryClick(id)}
                            >
                                {Icon && <Icon className="mr-2 h-4 w-4" />}
                                {category.title}
                            </Button>
                        );
                    })}
                </div>
            </SheetContent>
        </Sheet>
        
        <main className="container mx-auto px-4 sm:px-6 lg:px-8 py-8">
            <div className="max-w-3xl mx-auto mb-8">
                <div className="relative">
                    <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                    <Input
                        id="search"
                        type="text"
                        placeholder="Search 500+ commands (e.g., 'grep', 'chmod', 'git push')..."
                        className="w-full pl-12 h-14 text-lg border-2 border-primary/20 focus:border-primary transition"
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                    />
                </div>
            </div>

            <div className="flex justify-center flex-wrap gap-2 mb-12">
                {quickNavCategories.map(catId => {
                    const category = termuxCommands[catId];
                    if (!category) return null;
                    const Icon = iconMap[category.icon];
                    return (
                        <Button key={catId} variant={activeCategory === catId && !searchTerm ? 'default' : 'outline'} onClick={() => handleCategoryClick(catId)}>
                            {Icon && <Icon className="mr-2 h-4 w-4" />}
                            {category.title}
                        </Button>
                    );
                })}
            </div>

            <div className="grid lg:grid-cols-[280px_1fr] gap-8">
                <aside className="hidden lg:block sticky top-24 self-start">
                    <h3 className="text-xl font-headline font-semibold text-primary mb-4">Categories</h3>
                    <div className="space-y-1">
                        {Object.entries(termuxCommands).map(([id, category]) => {
                            const Icon = iconMap[category.icon];
                            return (
                                <Button
                                    key={id}
                                    variant={activeCategory === id && !searchTerm ? 'secondary' : 'ghost'}
                                    className="w-full justify-start"
                                    onClick={() => handleCategoryClick(id)}
                                >
                                    {Icon && <Icon className="mr-2 h-4 w-4" />}
                                    {category.title}
                                    <span className="ml-auto text-xs opacity-60">{category.commands.length}</span>
                                </Button>
                            );
                        })}
                    </div>
                </aside>

                <div className="min-w-0">
                    <AiCommandSuggester />
                    
                    <div className="my-8 p-4 bg-card rounded-lg border">
                        <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-4">
                            {searchTerm ? (
                                <h2 className="text-2xl font-headline font-semibold text-primary">
                                    Search Results for "{searchTerm}"
                                </h2>
                            ) : (
                                <h2 className="text-2xl font-headline font-semibold text-primary">
                                    {activeCategoryData?.title}
                                </h2>
                            )}
                            <div className="flex items-center gap-2">
                                <Button size="sm" variant={difficulty === 'all' ? 'default' : 'outline'} onClick={() => setDifficulty('all')}>All</Button>
                                <Button size="sm" variant={difficulty === 'beginner' ? 'default' : 'outline'} className="hover:bg-green-500/20 hover:text-green-400" onClick={() => setDifficulty('beginner')}>Beginner</Button>
                                <Button size="sm" variant={difficulty === 'intermediate' ? 'default' : 'outline'} className="hover:bg-yellow-500/20 hover:text-yellow-400" onClick={() => setDifficulty('intermediate')}>Intermediate</Button>
                                <Button size="sm" variant={difficulty === 'advanced' ? 'default' : 'outline'} className="hover:bg-red-500/20 hover:text-red-400" onClick={() => setDifficulty('advanced')}>Advanced</Button>
                            </div>
                        </div>
                    </div>

                    <div className="space-y-6">
                        {filteredCommands.length > 0 ? (
                            filteredCommands.map(cmd => 
                                <CommandItem 
                                    key={cmd.command} 
                                    command={cmd} 
                                />
                            )
                        ) : (
                             <Card className="text-center py-12">
                                <CardHeader>
                                    <CardTitle>No Commands Found</CardTitle>
                                </CardHeader>
                                <CardContent>
                                    <p className="text-muted-foreground">Try adjusting your search or filter.</p>
                                </CardContent>
                             </Card>
                        )}
                    </div>
                </div>
            </div>

            <div className="text-center mt-16">
                 <Button variant="secondary" onClick={() => toast({ title: "Export feature coming soon!" })}>
                    <Download className="mr-2 h-4 w-4" /> Export Cheatsheet
                </Button>
            </div>
        </main>
        
        <footer className="text-center py-8 mt-12 border-t border-primary/20">
            <p className="text-muted-foreground">&copy; 2024 Termux Navigator. For educational purposes only.</p>
        </footer>
    </div>
  );
}
