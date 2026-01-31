
'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Terminal, Shield, Lock, User, ArrowRight, Loader2 } from 'lucide-react';
import { useAuth } from '@/firebase';
import { signInWithEmailAndPassword } from 'firebase/auth';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from '@/components/ui/card';
import { useToast } from '@/hooks/use-toast';

export default function AdminLoginPage() {
    const router = useRouter();
    const { toast } = useToast();
    const auth = useAuth();

    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [loading, setLoading] = useState(false);

    const handleLogin = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!auth) return;

        setLoading(true);
        try {
            await signInWithEmailAndPassword(auth, email, password);
            toast({ title: "Welcome back!", description: "Logged in successfully." });
            router.push('/admin/dashboard');
        } catch (error: any) {
            toast({ 
                variant: "destructive", 
                title: "Login Failed", 
                description: "Invalid email or password. Use your Firebase credentials." 
            });
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen w-full flex items-center justify-center bg-background p-4 sm:p-6 lg:p-8">
            <Card className="w-full max-w-[400px] border-primary/20 bg-card/50 backdrop-blur-xl">
                <CardHeader className="text-center">
                    <div className="flex justify-center mb-4">
                        <div className="p-3 bg-primary/10 rounded-full border border-primary/20">
                            <Terminal className="h-10 w-10 text-primary" />
                        </div>
                    </div>
                    <CardTitle className="text-2xl font-bold tracking-tight text-primary">Admin Access</CardTitle>
                    <CardDescription>Enter your credentials to manage the command database.</CardDescription>
                </CardHeader>
                <form onSubmit={handleLogin}>
                    <CardContent className="space-y-4">
                        <div className="space-y-2">
                            <label className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70 flex items-center gap-2">
                                <User className="h-4 w-4" /> Email
                            </label>
                            <Input 
                                type="email" 
                                placeholder="admin@example.com" 
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                required 
                                className="bg-background/50"
                            />
                        </div>
                        <div className="space-y-2">
                            <label className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70 flex items-center gap-2">
                                <Lock className="h-4 w-4" /> Password
                            </label>
                            <Input 
                                type="password" 
                                placeholder="••••••••" 
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                required 
                                className="bg-background/50"
                            />
                        </div>
                    </CardContent>
                    <CardFooter className="flex flex-col gap-4">
                        <Button type="submit" className="w-full group" disabled={loading}>
                            {loading ? <Loader2 className="animate-spin" /> : (
                                <>
                                    Sign In <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
                                </>
                            )}
                        </Button>
                        <Button variant="link" className="text-muted-foreground" onClick={() => router.push('/')}>
                            Back to Command List
                        </Button>
                    </CardFooter>
                </form>
                <div className="p-4 mt-2 bg-orange-500/10 border-t border-orange-500/20 rounded-b-lg">
                    <p className="text-[10px] text-orange-400 text-center uppercase font-bold tracking-widest flex items-center justify-center gap-2">
                        <Shield className="h-3 w-3" /> Restricted Administrative Area
                    </p>
                </div>
            </Card>
        </div>
    );
}
