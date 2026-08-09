// app/admin/users/page.tsx
'use client'

import * as React from 'react'
import Link from 'next/link'
import {
   Ban,
   Briefcase,
   Check,
   ChevronLeft,
   ChevronRight,
   Copy,
   KeyRound,
   MoreHorizontal,
   Pencil,
   Receipt,
   Search,
   ShieldCheck,
   Trash2,
   Users as UsersIcon,
} from 'lucide-react'

import { Avatar, AvatarFallback } from '@/components/ui/avatar'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import {
   Select,
   SelectContent,
   SelectItem,
   SelectTrigger,
   SelectValue,
} from '@/components/ui/select'
import {
   Table,
   TableBody,
   TableCell,
   TableHead,
   TableHeader,
   TableRow,
} from '@/components/ui/table'
import {
   DropdownMenu,
   DropdownMenuContent,
   DropdownMenuItem,
   DropdownMenuLabel,
   DropdownMenuSeparator,
   DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'
import {
   Dialog,
   DialogContent,
   DialogFooter,
   DialogHeader,
   DialogTitle,
} from '@/components/ui/dialog'
import {
   AlertDialog,
   AlertDialogAction,
   AlertDialogCancel,
   AlertDialogContent,
   AlertDialogDescription,
   AlertDialogFooter,
   AlertDialogHeader,
   AlertDialogTitle,
} from '@/components/ui/alert-dialog'
import { cn } from '@/lib/utils'

// ---------- Types + mock data (replace with GET /api/admin/users) ----------

type UserStatus = 'active' | 'suspended'

type AdminUser = {
   id: string
   fullName: string
   email: string
   phone: string
   balance: number
   status: UserStatus
   role: 'user' | 'admin'
   joinedAt: string
}

const allUsers: AdminUser[] = [
   {
      id: 'u1',
      fullName: 'Amaka Obi',
      email: 'amaka@example.com',
      phone: '+234 803 000 1111',
      balance: 1240.5,
      status: 'active',
      role: 'user',
      joinedAt: '2026-02-14',
   },
   {
      id: 'u2',
      fullName: 'John Fadare',
      email: 'john@example.com',
      phone: '+234 809 222 3344',
      balance: 60,
      status: 'active',
      role: 'user',
      joinedAt: '2026-03-02',
   },
   {
      id: 'u3',
      fullName: 'Grace Idowu',
      email: 'grace@example.com',
      phone: '+234 701 555 8899',
      balance: 3820,
      status: 'suspended',
      role: 'user',
      joinedAt: '2025-11-20',
   },
   {
      id: 'u4',
      fullName: 'Kunle Ade',
      email: 'kunle@example.com',
      phone: '+234 802 444 7766',
      balance: 0,
      status: 'active',
      role: 'user',
      joinedAt: '2026-06-01',
   },
   {
      id: 'u5',
      fullName: 'Chidi Nwosu',
      email: 'chidi@example.com',
      phone: '+234 705 333 2211',
      balance: 980.25,
      status: 'active',
      role: 'user',
      joinedAt: '2026-01-09',
   },
   {
      id: 'u6',
      fullName: 'Ifeoma Eze',
      email: 'ifeoma@example.com',
      phone: '+234 706 888 4433',
      balance: 210,
      status: 'active',
      role: 'user',
      joinedAt: '2026-04-18',
   },
]

const PAGE_SIZE = 5

export default function AdminUsersPage() {
   const [users, setUsers] = React.useState(allUsers)
   const [query, setQuery] = React.useState('')
   const [statusFilter, setStatusFilter] = React.useState<'all' | UserStatus>('all')
   const [page, setPage] = React.useState(1)

   const [editTarget, setEditTarget] = React.useState<AdminUser | null>(null)
   const [editForm, setEditForm] = React.useState({ fullName: '', email: '', phone: '' })

   const [confirmAction, setConfirmAction] = React.useState<{
      user: AdminUser
      type: 'suspend' | 'unsuspend' | 'delete' | 'resetPassword' | 'resetWithdrawalPassword'
   } | null>(null)

   const [generatedPassword, setGeneratedPassword] = React.useState<string | null>(null)

   const filtered = users.filter((u) => {
      const matchesQuery =
         u.fullName.toLowerCase().includes(query.toLowerCase()) ||
         u.email.toLowerCase().includes(query.toLowerCase())
      const matchesStatus = statusFilter === 'all' || u.status === statusFilter
      return matchesQuery && matchesStatus
   })

   const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE))
   const paged = filtered.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE)

   function openEdit(u: AdminUser) {
      setEditForm({ fullName: u.fullName, email: u.email, phone: u.phone })
      setEditTarget(u)
   }

   function saveEdit() {
      if (!editTarget) return
      // TODO: PATCH /api/admin/users/:id
      setUsers((prev) =>
         prev.map((u) => (u.id === editTarget.id ? { ...u, ...editForm } : u)),
      )
      setEditTarget(null)
   }

   function runConfirmedAction() {
      if (!confirmAction) return
      const { user, type } = confirmAction

      if (type === 'suspend' || type === 'unsuspend') {
         // TODO: PATCH /api/admin/users/:id { status }
         setUsers((prev) =>
            prev.map((u) =>
               u.id === user.id
                  ? { ...u, status: type === 'suspend' ? 'suspended' : 'active' }
                  : u,
            ),
         )
         setConfirmAction(null)
      } else if (type === 'delete') {
         // TODO: DELETE /api/admin/users/:id
         setUsers((prev) => prev.filter((u) => u.id !== user.id))
         setConfirmAction(null)
      } else if (type === 'resetPassword' || type === 'resetWithdrawalPassword') {
         // TODO: POST /api/admin/users/:id/reset-password (or reset-withdrawal-password)
         const temp = Math.random().toString(36).slice(-10)
         setGeneratedPassword(temp)
         setConfirmAction(null)
      }
   }

   return (
      <div className="space-y-6 p-4 lg:p-6">
         <div>
            <h1 className="text-xl font-semibold">Users</h1>
            <p className="text-sm text-muted-foreground">
               Search, manage, and take action on user accounts.
            </p>
         </div>

         <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
            <div className="relative flex-1 sm:max-w-sm">
               <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
               <Input
                  placeholder="Search by name or email…"
                  className="pl-9"
                  value={query}
                  onChange={(e) => {
                     setQuery(e.target.value)
                     setPage(1)
                  }}
               />
            </div>
            <Select
               value={statusFilter}
               onValueChange={(v) => {
                  setStatusFilter(v as typeof statusFilter)
                  setPage(1)
               }}
            >
               <SelectTrigger className="w-full sm:w-40">
                  <SelectValue placeholder="Status" />
               </SelectTrigger>
               <SelectContent>
                  <SelectItem value="all">All statuses</SelectItem>
                  <SelectItem value="active">Active</SelectItem>
                  <SelectItem value="suspended">Suspended</SelectItem>
               </SelectContent>
            </Select>
         </div>

         <div className="rounded-lg border border-border/60">
            <Table>
               <TableHeader>
                  <TableRow className="hover:bg-transparent">
                     <TableHead className='py-6'>User</TableHead>
                     <TableHead>Phone</TableHead>
                     <TableHead>Balance</TableHead>
                     <TableHead>Status</TableHead>
                     <TableHead>Joined</TableHead>
                     <TableHead className="text-right">Actions</TableHead>
                  </TableRow>
               </TableHeader>
               <TableBody>
                  {paged.map((u) => (
                     <TableRow key={u.id} className="text-sm">
                        <TableCell className='py-6'>
                           <div className="flex items-center gap-2.5">
                              <Avatar className="h-8 w-8 border border-border">
                                 <AvatarFallback className="bg-primary/15 text-xs font-semibold text-primary">
                                    {u.fullName
                                       .split(' ')
                                       .map((n) => n[0])
                                       .join('')
                                       .slice(0, 2)}
                                 </AvatarFallback>
                              </Avatar>
                              <div>
                                 <p className="font-medium">{u.fullName}</p>
                                 <p className="text-xs text-muted-foreground">{u.email}</p>
                              </div>
                           </div>
                        </TableCell>
                        <TableCell className="text-muted-foreground">{u.phone}</TableCell>
                        <TableCell className="font-mono">${u.balance.toLocaleString()}</TableCell>
                        <TableCell>
                           <span
                              className={cn(
                                 'inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-medium capitalize',
                                 u.status === 'active'
                                    ? 'border-primary/30 bg-primary/10 text-primary'
                                    : 'border-destructive/30 bg-destructive/10 text-destructive',
                              )}
                           >
                              {u.status}
                           </span>
                        </TableCell>
                        <TableCell className="text-muted-foreground">{u.joinedAt}</TableCell>
                        <TableCell className="text-right">
                           <DropdownMenu>
                              <DropdownMenuTrigger>
                                 <div className="h-7 w-7">
                                    <MoreHorizontal className="h-4 w-4" />
                                 </div>
                              </DropdownMenuTrigger>
                              <DropdownMenuContent align="end" className="w-52">
                                 <DropdownMenuLabel>{u.fullName}</DropdownMenuLabel>
                                 <DropdownMenuSeparator />
                                 <DropdownMenuItem>
                                    <Link href={`/admin/users-management/${u.id}/portfolio`}>
                                       <Briefcase className="mr-2 h-4 w-4" /> View portfolio
                                    </Link>
                                 </DropdownMenuItem>
                                 <DropdownMenuItem>
                                    <Link href={`/admin/users-management/${u.id}/transactions`}>
                                       <Receipt className="mr-2 h-4 w-4" /> View transactions
                                    </Link>
                                 </DropdownMenuItem>
                                 <DropdownMenuItem>
                                    <Link href={`/admin/users-management/${u.id}/referrals`}>
                                       <UsersIcon className="mr-2 h-4 w-4" /> View referrals
                                    </Link>
                                 </DropdownMenuItem>
                                 <DropdownMenuSeparator />
                                 <DropdownMenuItem onClick={() => openEdit(u)}>
                                    <Pencil className="mr-2 h-4 w-4" /> Edit
                                 </DropdownMenuItem>
                                 <DropdownMenuItem
                                    onClick={() =>
                                       setConfirmAction({
                                          user: u,
                                          type: u.status === 'active' ? 'suspend' : 'unsuspend',
                                       })
                                    }
                                 >
                                    {u.status === 'active' ? (
                                       <>
                                          <Ban className="mr-2 h-4 w-4" /> Suspend
                                       </>
                                    ) : (
                                       <>
                                          <Check className="mr-2 h-4 w-4" /> Unsuspend
                                       </>
                                    )}
                                 </DropdownMenuItem>
                                 <DropdownMenuItem
                                    onClick={() => setConfirmAction({ user: u, type: 'resetPassword' })}
                                 >
                                    <KeyRound className="mr-2 h-4 w-4" /> Reset password
                                 </DropdownMenuItem>
                                 <DropdownMenuItem
                                    onClick={() =>
                                       setConfirmAction({ user: u, type: 'resetWithdrawalPassword' })
                                    }
                                 >
                                    <ShieldCheck className="mr-2 h-4 w-4" /> Reset withdrawal password
                                 </DropdownMenuItem>
                                 <DropdownMenuSeparator />
                                 <DropdownMenuItem
                                    className="text-destructive focus:text-destructive"
                                    onClick={() => setConfirmAction({ user: u, type: 'delete' })}
                                 >
                                    <Trash2 className="mr-2 h-4 w-4" /> Delete
                                 </DropdownMenuItem>
                              </DropdownMenuContent>
                           </DropdownMenu>
                        </TableCell>
                     </TableRow>
                  ))}
                  {paged.length === 0 && (
                     <TableRow>
                        <TableCell colSpan={6} className="p-8 text-center text-sm text-muted-foreground">
                           No users match your search.
                        </TableCell>
                     </TableRow>
                  )}
               </TableBody>
            </Table>
         </div>

         <div className="flex items-center justify-between text-sm text-muted-foreground">
            <span>
               Showing {paged.length === 0 ? 0 : (page - 1) * PAGE_SIZE + 1}–
               {(page - 1) * PAGE_SIZE + paged.length} of {filtered.length}
            </span>
            <div className="flex items-center gap-1">
               <Button
                  variant="outline"
                  size="icon"
                  className="h-7 w-7"
                  disabled={page === 1}
                  onClick={() => setPage((p) => p - 1)}
               >
                  <ChevronLeft className="h-3.5 w-3.5" />
               </Button>
               <span className="px-2 text-xs">
                  Page {page} of {totalPages}
               </span>
               <Button
                  variant="outline"
                  size="icon"
                  className="h-7 w-7"
                  disabled={page === totalPages}
                  onClick={() => setPage((p) => p + 1)}
               >
                  <ChevronRight className="h-3.5 w-3.5" />
               </Button>
            </div>
         </div>

         {/* Edit dialog */}
         <Dialog open={!!editTarget} onOpenChange={(open) => !open && setEditTarget(null)}>
            <DialogContent>
               <DialogHeader>
                  <DialogTitle>Edit user</DialogTitle>
               </DialogHeader>
               <div className="space-y-3 py-2">
                  <div className="space-y-1.5">
                     <Label htmlFor="editFullName">Full name</Label>
                     <Input
                        id="editFullName"
                        value={editForm.fullName}
                        onChange={(e) => setEditForm((f) => ({ ...f, fullName: e.target.value }))}
                     />
                  </div>
                  <div className="space-y-1.5">
                     <Label htmlFor="editEmail">Email</Label>
                     <Input
                        id="editEmail"
                        type="email"
                        value={editForm.email}
                        onChange={(e) => setEditForm((f) => ({ ...f, email: e.target.value }))}
                     />
                  </div>
                  <div className="space-y-1.5">
                     <Label htmlFor="editPhone">Phone</Label>
                     <Input
                        id="editPhone"
                        value={editForm.phone}
                        onChange={(e) => setEditForm((f) => ({ ...f, phone: e.target.value }))}
                     />
                  </div>
               </div>
               <DialogFooter>
                  <Button variant="outline" onClick={() => setEditTarget(null)}>
                     Cancel
                  </Button>
                  <Button onClick={saveEdit}>Save changes</Button>
               </DialogFooter>
            </DialogContent>
         </Dialog>

         {/* Confirm destructive / sensitive actions */}
         <AlertDialog open={!!confirmAction} onOpenChange={(open) => !open && setConfirmAction(null)}>
            <AlertDialogContent>
               <AlertDialogHeader>
                  <AlertDialogTitle>{confirmTitle(confirmAction)}</AlertDialogTitle>
                  <AlertDialogDescription>{confirmDescription(confirmAction)}</AlertDialogDescription>
               </AlertDialogHeader>
               <AlertDialogFooter>
                  <AlertDialogCancel>Cancel</AlertDialogCancel>
                  <AlertDialogAction
                     onClick={runConfirmedAction}
                     className={cn(
                        confirmAction?.type === 'delete' &&
                        'bg-destructive text-destructive-foreground hover:bg-destructive/90',
                     )}
                  >
                     Confirm
                  </AlertDialogAction>
               </AlertDialogFooter>
            </AlertDialogContent>
         </AlertDialog>

         {/* Generated temp password */}
         <Dialog open={!!generatedPassword} onOpenChange={(open) => !open && setGeneratedPassword(null)}>
            <DialogContent>
               <DialogHeader>
                  <DialogTitle>Temporary password generated</DialogTitle>
               </DialogHeader>
               <div className="space-y-2 py-2">
                  <p className="text-sm text-muted-foreground">
                     Share this with the user securely. It won't be shown again.
                  </p>
                  <div className="flex items-center justify-between rounded-md border border-border/60 bg-white/5 px-3 py-2">
                     <span className="font-mono text-sm">{generatedPassword}</span>
                     <Button
                        variant="ghost"
                        size="icon"
                        className="h-6 w-6"
                        onClick={() => generatedPassword && navigator.clipboard.writeText(generatedPassword)}
                     >
                        <Copy className="h-3.5 w-3.5" />
                     </Button>
                  </div>
               </div>
               <DialogFooter>
                  <Button onClick={() => setGeneratedPassword(null)}>Done</Button>
               </DialogFooter>
            </DialogContent>
         </Dialog>
      </div>
   )
}

// ---------- Confirm copy helpers ----------

function confirmTitle(action: { type: string } | null) {
   if (!action) return ''
   return {
      suspend: 'Suspend this user?',
      unsuspend: 'Unsuspend this user?',
      delete: 'Delete this user?',
      resetPassword: 'Reset login password?',
      resetWithdrawalPassword: 'Reset withdrawal password?',
   }[action.type as 'suspend' | 'unsuspend' | 'delete' | 'resetPassword' | 'resetWithdrawalPassword']
}

function confirmDescription(action: { type: string } | null) {
   if (!action) return ''
   return {
      suspend: 'The user will be unable to log in or perform financial operations until unsuspended.',
      unsuspend: 'The user will regain full access to their account immediately.',
      delete:
         'This permanently removes the user and their data. This action cannot be undone.',
      resetPassword:
         'A new temporary login password will be generated. The user will need to change it on next login.',
      resetWithdrawalPassword:
         'This clears the user\'s withdrawal password. They will need to set a new one before withdrawing again.',
   }[action.type as 'suspend' | 'unsuspend' | 'delete' | 'resetPassword' | 'resetWithdrawalPassword']
}