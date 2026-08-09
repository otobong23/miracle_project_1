

// app/admin/users/[id]/referrals/page.tsx
'use client'

import { crew, referralStats } from '@/lib/mock-data'
import { Badge } from '@/components/ui/badge'
import { Card, CardContent } from '@/components/ui/card'
import {
   Table,
   TableBody,
   TableCell,
   TableHead,
   TableHeader,
   TableRow,
} from '@/components/ui/table'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'

// TODO: replace `crew` / `referralStats` imports with GET /api/admin/users/:id/referrals

export default function AdminUserReferralsPage({ params }: { params: { id: string } }) {
   return (
      <div className="space-y-6">
         <div className="grid gap-4 sm:grid-cols-3">
            <StatCard label="Total referrals" value={referralStats.totalReferrals} />
            <StatCard label="Referral earnings" value={`$${referralStats.earnings.toLocaleString()}`} />
            <StatCard
               label="Levels"
               value={`${referralStats.level1} / ${referralStats.level2} / ${referralStats.level3}`}
               sublabel="L1 / L2 / L3"
            />
         </div>

         <Tabs defaultValue="level1">
            <TabsList>
               <TabsTrigger value="level1">
                  Level 1
                  <Badge variant="secondary" className="ml-1.5 h-5 px-1.5 text-[10px]">
                     {crew.level1.length}
                  </Badge>
               </TabsTrigger>
               <TabsTrigger value="level2">
                  Level 2
                  <Badge variant="secondary" className="ml-1.5 h-5 px-1.5 text-[10px]">
                     {crew.level2.length}
                  </Badge>
               </TabsTrigger>
               <TabsTrigger value="level3">
                  Level 3
                  <Badge variant="secondary" className="ml-1.5 h-5 px-1.5 text-[10px]">
                     {crew.level3.length}
                  </Badge>
               </TabsTrigger>
            </TabsList>

            {(['level1', 'level2', 'level3'] as const).map((level) => (
               <TabsContent key={level} value={level}>
                  <CrewTable rows={crew[level]} />
               </TabsContent>
            ))}
         </Tabs>
      </div>
   )
}

function StatCard({
   label,
   value,
   sublabel,
}: {
   label: string
   value: string | number
   sublabel?: string
}) {
   return (
      <Card className="border-border/60 bg-white/2">
         <CardContent className="p-4">
            <p className="text-xs text-muted-foreground">{label}</p>
            <p className="mt-1 text-xl font-semibold">{value}</p>
            {sublabel && <p className="mt-0.5 text-xs text-muted-foreground">{sublabel}</p>}
         </CardContent>
      </Card>
   )
}

function CrewTable({ rows }: { rows: typeof crew.level1 }) {
   if (rows.length === 0) {
      return (
         <div className="rounded-lg border border-dashed border-border/60 p-8 text-center text-sm text-muted-foreground">
            No members at this level.
         </div>
      )
   }
   return (
      <div className="rounded-lg border border-border/60">
         <Table>
            <TableHeader>
               <TableRow className="hover:bg-transparent">
                  <TableHead className='py-5'>Member</TableHead>
                  <TableHead>Joined</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead className="text-right">Investment</TableHead>
                  <TableHead className="text-right">Team</TableHead>
               </TableRow>
            </TableHeader>
            <TableBody>
               {rows.map((r) => (
                  <TableRow key={r.id} className="text-sm">
                     <TableCell className="font-medium py-5">{r.name}</TableCell>
                     <TableCell className="text-muted-foreground">{r.joinDate}</TableCell>
                     <TableCell>
                        <Badge variant={r.status === 'active' ? 'secondary' : 'outline'}>
                           {r.status}
                        </Badge>
                     </TableCell>
                     <TableCell className="text-right">{r.investment} USDT</TableCell>
                     <TableCell className="text-right">{r.teamSize}</TableCell>
                  </TableRow>
               ))}
            </TableBody>
         </Table>
      </div>
   )
}