import React, { useState } from 'react';
import { Hexagon, ArrowRight, Lock } from 'lucide-react';
import { Button } from '../ui/Button';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/Card';

export function LoginPage({ onLogin }) {
    const [loading, setLoading] = useState(false);

    const handleSubmit = (e) => {
        e.preventDefault();
        setLoading(true);
        // Simulate API call
        setTimeout(() => {
            onLogin();
            setLoading(false);
        }, 1000);
    };

    return (
        <div className="min-h-screen bg-slate-50 flex items-center justify-center p-4">
            <div className="w-full max-w-md">
                <div className="flex justify-center mb-8">
                    <div className="flex items-center gap-2">
                        <div className="flex items-center justify-center w-10 h-10 rounded bg-industrial-accent text-white">
                            <Hexagon className="w-6 h-6" />
                        </div>
                        <span className="text-2xl font-bold tracking-tight text-slate-900">Twin Portal</span>
                    </div>
                </div>

                <Card className="border-slate-200 shadow-xl">
                    <CardHeader className="space-y-1">
                        <CardTitle className="text-2xl text-center">Sign in to your account</CardTitle>
                        <p className="text-center text-sm text-slate-500">
                            Enter your credentials to access the digital twin system
                        </p>
                    </CardHeader>
                    <CardContent>
                        <form onSubmit={handleSubmit} className="space-y-4">
                            <div className="space-y-2">
                                <label className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70" htmlFor="email">
                                    Email
                                </label>
                                <input
                                    className="flex h-10 w-full rounded-md border border-slate-200 bg-white px-3 py-2 text-sm ring-offset-white file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-slate-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-950 focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
                                    id="email"
                                    placeholder="admin@industrial.com"
                                    type="email"
                                    defaultValue="admin@industrial.com"
                                    required
                                />
                            </div>
                            <div className="space-y-2">
                                <label className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70" htmlFor="password">
                                    Password
                                </label>
                                <div className="relative">
                                    <input
                                        className="flex h-10 w-full rounded-md border border-slate-200 bg-white px-3 py-2 text-sm ring-offset-white file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-slate-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-950 focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 pr-10"
                                        id="password"
                                        type="password"
                                        defaultValue="password"
                                        required
                                    />
                                    <Lock className="absolute right-3 top-2.5 h-4 w-4 text-slate-400" />
                                </div>
                            </div>
                            <Button className="w-full bg-industrial-primary hover:bg-blue-700" type="submit" disabled={loading}>
                                {loading ? "Authenticating..." : (
                                    <span className="flex items-center gap-2">
                                        Sign In <ArrowRight className="w-4 h-4" />
                                    </span>
                                )}
                            </Button>
                        </form>
                    </CardContent>
                </Card>
                <div className="mt-4 text-center text-xs text-slate-400">
                    Protected by Industrial Grade Encryption
                </div>
            </div>
        </div>
    );
}
