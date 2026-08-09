'use client';
import { Copy } from "lucide-react";
import { Badge } from "../ui/badge";
import { Button } from "../ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "../ui/card";
import { Input } from "../ui/input";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../ui/tabs";
import { crew, user } from "@/lib/mock-data";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "../ui/table";


// function CrewTable({ rows }: { rows: typeof crew.level1 }) {
//    if (rows.length === 0) return <div className="p-8 text-center text-sm text-muted-foreground">No members yet.</div>;
//    return (
//       <div className="divide-y divide-border">
//          <div className="grid grid-cols-[1fr_1fr_auto_auto_auto] gap-4 px-6 py-3 text-xs uppercase tracking-wider text-muted-foreground">
//             <div>Member</div><div>Joined</div><div>Status</div><div className="text-right">Investment</div><div className="text-right">Team</div>
//          </div>
//          {rows.map((r) => (
//             <div key={r.id} className="grid grid-cols-[1fr_1fr_auto_auto_auto] gap-4 px-6 py-3 text-sm">
//                <div className="font-medium">{r.name}</div>
//                <div className="text-muted-foreground">{r.joinDate}</div>
//                <div><Badge variant={r.status === "active" ? "secondary" : "outline"}>{r.status}</Badge></div>
//                <div className="text-right">{r.investment} USDT</div>
//                <div className="text-right">{r.teamSize}</div>
//             </div>
//          ))}
//       </div>
//    );
// }

function CrewTable({ rows }: { rows: typeof crew.level1 }) {
   if (rows.length === 0) return <div className="p-8 text-center text-sm text-muted-foreground">No members yet.</div>;
   return (
      <div className="">
         <Table>
            <TableHeader className="divide-y-2 divide-border/60">
               <TableRow className="hover:bg-transparent">
                  <TableHead className="px-6 py-4">Member</TableHead>
                  <TableHead className="px-6 py-4">Joined</TableHead>
                  <TableHead className="px-6 py-4">Status</TableHead>
                  <TableHead className="px-6 py-4 text-right">Investment</TableHead>
                  <TableHead className="px-6 py-4 text-right">Team</TableHead>
               </TableRow>
            </TableHeader>
            <TableBody className="divide-y divide-border/60">
               {rows.map((r) => (
                  <TableRow key={r.id} className="text-sm">
                     <TableCell className="px-6 py-4 font-medium">{r.name}</TableCell>
                     <TableCell className="px-6 py-4 text-muted-foreground">{r.joinDate}</TableCell>
                     <TableCell className="px-6 py-4"><Badge variant={r.status === "active" ? "secondary" : "outline"}>{r.status}</Badge></TableCell>
                     <TableCell className="px-6 py-4 text-right">{r.investment} USDT</TableCell>
                     <TableCell className="px-6 py-4 text-right">{r.teamSize}</TableCell>
                  </TableRow>
               ))}
            </TableBody>
         </Table>
      </div>
   );
}

export function ReferralsPage() {
   return (
      <div className="space-y-6">
         <div className="grid gap-4 lg:grid-cols-[1fr_1fr]">
            <Card>
               <CardHeader><CardTitle className="text-base">Your referral link</CardTitle></CardHeader>
               <CardContent className="space-y-3">
                  <div>
                     <div className="mb-1 text-xs text-muted-foreground">Code</div>
                     <div className="flex gap-2">
                        <Input readOnly value={user.referralCode} className="font-mono" />
                        <Button variant="outline" size="icon" onClick={() => navigator.clipboard?.writeText(user.referralCode)}><Copy className="size-4" /></Button>
                     </div>
                  </div>
                  <div>
                     <div className="mb-1 text-xs text-muted-foreground">Link</div>
                     <div className="flex gap-2">
                        <Input readOnly value={user.referralLink} className="font-mono text-xs" />
                        <Button variant="outline" size="icon" onClick={() => navigator.clipboard?.writeText(user.referralLink)}><Copy className="size-4" /></Button>
                     </div>
                  </div>
               </CardContent>
            </Card>

            <div className="grid grid-cols-2 gap-4">
               <Card><CardContent className="p-4"><div className="text-xs text-muted-foreground">Total referrals</div><div className="mt-1 text-2xl font-semibold">{crew.level1.length + crew.level2.length + crew.level3.length}</div></CardContent></Card>
               <Card><CardContent className="p-4"><div className="text-xs text-muted-foreground">Referral earnings</div><div className="mt-1 text-2xl font-semibold text-primary">{user.totalEarnings.toFixed(2)} USDT</div></CardContent></Card>
               <Card><CardContent className="p-4"><div className="text-xs text-muted-foreground">L1 bonus</div><div className="mt-1 text-lg font-semibold">10%</div></CardContent></Card>
               <Card><CardContent className="p-4"><div className="text-xs text-muted-foreground">L2 / L3</div><div className="mt-1 text-lg font-semibold">5% / 2%</div></CardContent></Card>
            </div>
         </div>

         <Card>
            <CardHeader><CardTitle className="text-base">Your crew</CardTitle></CardHeader>
            <CardContent className="p-0">
               <Tabs defaultValue="l1">
                  <div className="px-6 pt-2">
                     <TabsList>
                        <TabsTrigger value="l1">Level 1 · {crew.level1.length}</TabsTrigger>
                        <TabsTrigger value="l2">Level 2 · {crew.level2.length}</TabsTrigger>
                        <TabsTrigger value="l3">Level 3 · {crew.level3.length}</TabsTrigger>
                     </TabsList>
                  </div>
                  <TabsContent value="l1"><CrewTable rows={crew.level1} /></TabsContent>
                  <TabsContent value="l2"><CrewTable rows={crew.level2} /></TabsContent>
                  <TabsContent value="l3"><CrewTable rows={crew.level3} /></TabsContent>
               </Tabs>
            </CardContent>
         </Card>
      </div>
   );
}