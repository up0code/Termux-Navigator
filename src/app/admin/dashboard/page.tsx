
'use client';

import React, { useState, useEffect, useMemo } from 'react';
import { useRouter } from 'next/navigation';
import { 
    Terminal, Users, Code, Folder, MessageSquare, BarChart3, Settings, Database, History, 
    LogOut, Menu, Plus, Search, Trash2, Edit2, Shield, LayoutDashboard, ChevronRight,
    Save, X, Download, Upload, CheckCircle2, AlertTriangle, Info
} from 'lucide-react';
import { 
    BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip as RechartsTooltip, ResponsiveContainer,
    PieChart, Pie, Cell
} from 'recharts';

import { useFirestore, useCollection, useAuth, useUser } from '@/firebase';
import { collection, doc, addDoc, updateDoc, deleteDoc, serverTimestamp, query, orderBy } from 'firebase/firestore';
import { signOut } from 'firebase/auth';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from '@/components/ui/dialog';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { ScrollArea } from '@/components/ui/scroll-area';
import { useToast } from '@/hooks/use-toast';
import { cn } from '@/lib/utils';

const COLORS = ['#14b8a6', '#5eead4', '#0d9488', '#2dd4bf', '#0f766e', '#115e59', '#134e4a'];

const menuItems = [
    { id: 'dashboard', icon: LayoutDashboard, label: 'Dashboard' },
    { id: 'users', icon: Users, label: 'Users' },
    { id: 'commands', icon: Code, label: 'Commands' },
    { id: 'categories', icon: Folder, label: 'Categories' },
    { id: 'analytics', icon: BarChart3, label: 'Analytics' },
    { id: 'feedback', icon: MessageSquare, label: 'Feedback' },
    { id: 'settings', icon: Settings, label: 'Settings' },
    { id: 'backup', icon: Database, label: 'Backup & Restore' },
    { id: 'logs', icon: History, label: 'Activity Logs' },
    { id: 'extra1', icon: Info, label: 'Extra Item 1' },
    { id: 'extra2', icon: Info, label: 'Extra Item 2' },
];

export default function AdminDashboardPage() {
    const router = useRouter();
    const { toast } = useToast();
    const db = useFirestore();
    const { user, loading: authLoading } = useUser();
    
    const [activeTab, setActiveTab] = useState('dashboard');
    const [isSidebarOpen, setIsSidebarOpen] = useState(false);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [editingCommand, setEditingCommand] = useState<any>(null);
    const [searchTerm, setSearchTerm] = useState('');

    // Firebase Data
    const categoriesRef = useMemo(() => db ? query(collection(db, 'categories'), orderBy('title')) : null, [db]);
    const commandsRef = useMemo(() => db ? query(collection(db, 'commands'), orderBy('title')) : null, [db]);
    const logsRef = useMemo(() => db ? query(collection(db, 'logs'), orderBy('timestamp', 'desc')) : null, [db]);

    const { data: categories } = useCollection(categoriesRef);
    const { data: commands } = useCollection(commandsRef);
    const { data: logs } = useCollection(logsRef);

    useEffect(() => {
        if (!authLoading && !user) {
            router.replace('/admin/login');
        }
    }, [user, authLoading, router]);

    const handleLogout = async () => {
        if (db) {
            await signOut(useAuth()!);
            router.push('/');
        }
    };

    const addLog = (action: string, details: string) => {
        if (!db || !user) return;
        addDoc(collection(db, 'logs'), {
            action,
            details,
            timestamp: new Date().toISOString(),
            user: user.email
        });
    };

    const handleDeleteCommand = (id: string, title: string) => {
        if (!db) return;
        if (confirm(`Delete command "${title}"?`)) {
            deleteDoc(doc(db, 'commands', id));
            addLog('DELETE', `Removed command: ${title}`);
            toast({ title: "Command deleted" });
        }
    };

    const filteredCommands = useMemo(() => {
        if (!commands) return [];
        return commands.filter(c => 
            c.title?.toLowerCase().includes(searchTerm.toLowerCase()) || 
            c.command?.toLowerCase().includes(searchTerm.toLowerCase())
        );
    }, [commands, searchTerm]);

    if (authLoading) return <div className="flex h-screen items-center justify-center bg-background"><Terminal className="animate-spin text-primary" /></div>;

    return (
        <div className="flex h-screen bg-background overflow-hidden">
            {/* Sidebar */}
            <aside className={cn(
                "fixed inset-y-0 left-0 z-50 w-64 bg-card border-r transition-transform lg:translate-x-0 lg:static",
                !isSidebarOpen && "-translate-x-full"
            )}>
                <div className="flex flex-col h-full">
                    <div className="p-6 border-b flex items-center gap-3">
                        <div className="p-2 bg-primary/10 rounded-lg">
                            <Terminal className="text-primary h-6 w-6" />
                        </div>
                        <div>
                            <h2 className="font-bold text-lg text-primary">Admin Panel</h2>
                            <p className="text-xs text-muted-foreground">Termux Navigator CMS</p>
                        </div>
                    </div>

                    <ScrollArea className="flex-1 py-4">
                        <nav className="px-3 space-y-1">
                            {menuItems.map((item) => (
                                <button
                                    key={item.id}
                                    onClick={() => { setActiveTab(item.id); setIsSidebarOpen(false); }}
                                    className={cn(
                                        "w-full flex items-center gap-3 px-3 py-2 rounded-md transition-colors text-sm font-medium",
                                        activeTab === item.id 
                                            ? "bg-primary/10 text-primary" 
                                            : "text-muted-foreground hover:bg-muted hover:text-foreground"
                                    )}
                                >
                                    <item.icon className="h-4 w-4" />
                                    {item.label}
                                </button>
                            ))}
                        </nav>
                    </ScrollArea>

                    <div className="p-4 border-t">
                        <Button variant="destructive" className="w-full justify-start gap-3" onClick={handleLogout}>
                            <LogOut className="h-4 w-4" /> Logout
                        </Button>
                    </div>
                </div>
            </aside>

            {/* Main Content */}
            <main className="flex-1 flex flex-col min-w-0 overflow-hidden">
                <header className="h-16 border-b bg-card flex items-center justify-between px-6 shrink-0">
                    <div className="flex items-center gap-4">
                        <Button variant="ghost" size="icon" className="lg:hidden" onClick={() => setIsSidebarOpen(true)}>
                            <Menu className="h-5 w-5" />
                        </Button>
                        <h1 className="text-lg font-semibold capitalize">{activeTab}</h1>
                    </div>
                    <div className="flex items-center gap-3">
                        <div className="text-right hidden sm:block">
                            <p className="text-sm font-medium">{user?.email}</p>
                            <p className="text-xs text-muted-foreground">Super Admin</p>
                        </div>
                        <div className="h-10 w-10 rounded-full bg-primary flex items-center justify-center text-primary-foreground font-bold uppercase">
                            {user?.email?.[0]}
                        </div>
                    </div>
                </header>

                <ScrollArea className="flex-1 p-6 bg-muted/30">
                    <div className="max-w-6xl mx-auto space-y-6">
                        {activeTab === 'dashboard' && (
                            <>
                                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                                    <StatsCard icon={Users} label="Total Users" value="1,284" trend="+12%" color="text-primary" />
                                    <StatsCard icon={Code} label="Commands" value={commands?.length || '0'} trend="+8%" color="text-teal-500" />
                                    <StatsCard icon={Folder} label="Categories" value={categories?.length || '0'} trend="Stable" color="text-orange-500" />
                                    <StatsCard icon={MessageSquare} label="Pending Feedback" value="14" trend="-3%" color="text-destructive" />
                                </div>

                                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                                    <Card>
                                        <CardHeader><CardTitle>Distribution by Category</CardTitle></CardHeader>
                                        <CardContent className="h-[300px]">
                                            <ResponsiveContainer width="100%" height="100%">
                                                <PieChart>
                                                    <Pie data={[{name: 'Basic', value: 20}, {name: 'Network', value: 15}]} cx="50%" cy="50%" innerRadius={60} outerRadius={80} paddingAngle={5} dataKey="value">
                                                        {COLORS.map((color, i) => <Cell key={i} fill={color} />)}
                                                    </Pie>
                                                    <RechartsTooltip />
                                                </PieChart>
                                            </ResponsiveContainer>
                                        </CardContent>
                                    </Card>
                                    <Card>
                                        <CardHeader><CardTitle>Quick Actions</CardTitle></CardHeader>
                                        <CardContent className="space-y-3">
                                            <Button className="w-full justify-start gap-2" variant="outline" onClick={() => setActiveTab('commands')}><Plus className="h-4 w-4" /> Add New Command</Button>
                                            <Button className="w-full justify-start gap-2" variant="outline"><Database className="h-4 w-4" /> Run System Backup</Button>
                                            <Button className="w-full justify-start gap-2" variant="outline"><History className="h-4 w-4" /> Export Audit Logs</Button>
                                        </CardContent>
                                    </Card>
                                </div>
                            </>
                        )}

                        {activeTab === 'commands' && (
                            <Card>
                                <CardHeader className="flex flex-row items-center justify-between">
                                    <div>
                                        <CardTitle>Manage Commands</CardTitle>
                                        <CardDescription>View and edit the terminal command database.</CardDescription>
                                    </div>
                                    <Button onClick={() => setIsModalOpen(true)} className="gap-2">
                                        <Plus className="h-4 w-4" /> Add Command
                                    </Button>
                                </CardHeader>
                                <CardContent className="space-y-4">
                                    <div className="relative">
                                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                                        <Input 
                                            placeholder="Search commands..." 
                                            className="pl-10" 
                                            value={searchTerm}
                                            onChange={(e) => setSearchTerm(e.target.value)}
                                        />
                                    </div>
                                    <div className="rounded-md border bg-card">
                                        <Table>
                                            <TableHeader>
                                                <TableRow>
                                                    <TableHead>Title</TableHead>
                                                    <TableHead>Command</TableHead>
                                                    <TableHead>Difficulty</TableHead>
                                                    <TableHead className="text-right">Actions</TableHead>
                                                </TableRow>
                                            </TableHeader>
                                            <TableBody>
                                                {filteredCommands.map((cmd) => (
                                                    <TableRow key={cmd.id}>
                                                        <TableCell className="font-medium">{cmd.title}</TableCell>
                                                        <TableCell><code className="text-xs bg-muted p-1 rounded">{cmd.command}</code></TableCell>
                                                        <TableCell><Badge variant="outline" className="capitalize">{cmd.difficulty}</Badge></TableCell>
                                                        <TableCell className="text-right">
                                                            <div className="flex justify-end gap-2">
                                                                <Button variant="ghost" size="icon" className="h-8 w-8 text-orange-500 hover:text-orange-600"><Edit2 className="h-4 w-4" /></Button>
                                                                <Button variant="ghost" size="icon" className="h-8 w-8 text-destructive hover:text-destructive/80" onClick={() => handleDeleteCommand(cmd.id, cmd.title)}><Trash2 className="h-4 w-4" /></Button>
                                                            </div>
                                                        </TableCell>
                                                    </TableRow>
                                                ))}
                                            </TableBody>
                                        </Table>
                                    </div>
                                </CardContent>
                            </Card>
                        )}

                        {activeTab === 'logs' && (
                            <Card>
                                <CardHeader><CardTitle>Activity Logs</CardTitle></CardHeader>
                                <CardContent>
                                    <Table>
                                        <TableHeader>
                                            <TableRow>
                                                <TableHead>Time</TableHead>
                                                <TableHead>Action</TableHead>
                                                <TableHead>User</TableHead>
                                                <TableHead>Details</TableHead>
                                            </TableRow>
                                        </TableHeader>
                                        <TableBody>
                                            {logs?.map((log) => (
                                                <TableRow key={log.id}>
                                                    <TableCell className="text-xs whitespace-nowrap">{new Date(log.timestamp).toLocaleString()}</TableCell>
                                                    <TableCell><Badge variant={log.action === 'DELETE' ? 'destructive' : 'default'}>{log.action}</Badge></TableCell>
                                                    <TableCell className="text-xs">{log.user}</TableCell>
                                                    <TableCell className="text-xs">{log.details}</TableCell>
                                                </TableRow>
                                            ))}
                                        </TableBody>
                                    </Table>
                                </CardContent>
                            </Card>
                        )}

                        {/* Additional tabs show a consistent empty state for now */}
                        {['users', 'categories', 'analytics', 'feedback', 'settings', 'backup', 'extra1', 'extra2'].includes(activeTab) && (
                            <Card className="py-20 flex flex-col items-center justify-center text-center space-y-4">
                                <div className="p-4 bg-primary/10 rounded-full">
                                    <Shield className="h-10 w-10 text-primary" />
                                </div>
                                <div>
                                    <CardTitle>Management Module</CardTitle>
                                    <CardDescription>The {activeTab} section is active but currently empty.</CardDescription>
                                </div>
                                <Button variant="outline">Refresh Data</Button>
                            </Card>
                        )}
                    </div>
                </ScrollArea>
            </main>
        </div>
    );
}

function StatsCard({ icon: Icon, label, value, trend, color }: any) {
    return (
        <Card>
            <CardContent className="p-6">
                <div className="flex items-center justify-between">
                    <div className={cn("p-2 rounded-lg bg-current/10", color)}>
                        <Icon className="h-5 w-5" />
                    </div>
                    <span className={cn("text-xs font-bold", trend.startsWith('+') ? 'text-teal-500' : 'text-destructive')}>
                        {trend}
                    </span>
                </div>
                <div className="mt-4">
                    <h3 className="text-2xl font-bold">{value}</h3>
                    <p className="text-sm text-muted-foreground">{label}</p>
                </div>
            </CardContent>
        </Card>
    );
}
