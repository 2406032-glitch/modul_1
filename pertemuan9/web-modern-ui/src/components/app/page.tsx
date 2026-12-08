// File: src/app/page.tsx
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
Card,
CardContent,
CardDescription,
CardFooter,
CardHeader,
CardTitle,
} from "@/components/ui/card";
import { Spotlight } from "@/components/aceternity/Spotlight";
import { AnimatedCard } from "@/components/aceternity/AnimatedCard";
import { Code2, ExternalLink, FolderGit2, Sparkles, Layers, Cpu } from "lucide-react";
const projects = [
{
title: "Sistem Informasi Akademik",
desc: "Aplikasi pengelolaan data mahasiswa dan jadwal kuliah berbasis Next.js 16 & MySQL.",
tech: ["Next.js 16", "Prisma", "MySQL"],
icon: Layers,
},
{
title: "AI Code Review Assistant",
desc: "Otomatisasi peninjauan pull request GitHub menggunakan model bahasa modern.",
tech: ["TypeScript", "Tailwind", "API"],
icon: Cpu,
},
{
title: "Portal UMKM & Katalog Digital",
desc: "Website etalase produk lokal responsif dengan desain antarmuka modern.",
tech: ["shadcn/ui", "Motion", "Lucide"],
icon: Code2,
},
];
export default function HomePage() {
return (
<div className="min-h-screen bg-slate-950 text-slate-50 relative overflow-hidden
selection:bg-blue-500/30">
{/* Efek Spotlight ala Aceternity UI */}
<Spotlight className="-top-40 left-0 md:left-60 md:-top-20" fill="#38bdf8" />
{/* Navbar */}
<header className="relative z-10 border-b border-slate-800/80 bg-slate-950/60 backdropblur-md">
<div className="max-w-5xl mx-auto px-6 h-16 flex items-center justify-between">
<div className="flex items-center gap-2 font-bold text-lg tracking-tight">
<span>DevPortfolio<span className="text-sky-400">.ui</span></span>
</div>
<Button variant="outline" size="sm" className="border-slate-700 bg-slate-900 textslate-200 hover:bg-slate-800">
<FolderGit2 className="w-4 h-4 mr-2" />
GitHub Profil
</Button>
</div>
</header>
{/* Hero Section */}
<main className="relative z-10 max-w-5xl mx-auto px-6 py-20 space-y-20">
<section className="text-center max-w-2xl mx-auto space-y-6">
<h1 className="text-4xl md:text-5xl font-extrabold tracking-tight bg-gradient-to-b
from-white to-slate-400 bg-clip-text text-transparent">
Membangun Antarmuka Web Modern & Interaktif
</h1>
<p className="text-slate-400 text-base md:text-lg leading-relaxed">
Eksplorasi kombinasi komponen aksesibel dari shadcn/ui dengan efek visual dan animasi
halus ala Aceternity UI di atas kerangka kerja Next.js 16.
</p>
<div className="flex flex-wrap justify-center gap-3 pt-2">
<Button className="bg-sky-500 hover:bg-sky-600 text-slate-950 font-semibold">
Lihat Karya Proyek
</Button>
<Button variant="outline" className="border-slate-700 bg-slate-900/50 text-slate-200
hover:bg-slate-800">
Hubungi Saya
</Button>
</div>
</section>
{/* Grid Proyek Unggulan */}
<section className="space-y-6">
<div className="flex items-center justify-between">
<h2 className="text-2xl font-bold text-slate-100">Proyek Unggulan</h2>
<span className="text-xs text-slate-400">Hover kartu untuk melihat efek Motion</span>
</div>
<div className="grid grid-cols-1 md:grid-cols-3 gap-6">
{projects.map((item, idx) => {
const IconComponent = item.icon;
return (
<AnimatedCard key={item.title} delay={idx * 0.1}>
<Card className="bg-slate-900/70 border-slate-800 text-slate-100 h-full flex
flex-col justify-between hover:border-sky-500/50 transition-colors">
<CardHeader>
<div className="w-10 h-10 rounded-lg bg-sky-500/10 border border-sky-500/20
flex items-center justify-center mb-3">
<IconComponent className="w-5 h-5 text-sky-400" />
</div>
<CardTitle className="text-lg">{item.title}</CardTitle>
<CardDescription className="text-slate-400 text-sm">
{item.desc}
</CardDescription>
</CardHeader>
<CardContent>
<div className="flex flex-wrap gap-1.5">
{item.tech.map((t) => (
    <Badge key={t} variant="outline" className="border-slate-700 textslate-300 text-xs">
{t}
</Badge>
))}
</div>
</CardContent>
<CardFooter>
<Button variant="ghost" size="sm" className="w-full justify-between textsky-400 hover:text-sky-300 hover:bg-slate-800/60">
Detail Proyek
<ExternalLink className="w-4 h-4" />
</Button>
</CardFooter>
</Card>
</AnimatedCard>
);
})}
</div>
</section>
</main>
</div>
);
}
