
'use client';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { type Client } from "@/lib/data"
import { PlusCircle, MoreHorizontal, Mail, Phone, Edit, Trash2, Search } from "lucide-react"
import { DropdownMenu, DropdownMenuTrigger, DropdownMenuContent, DropdownMenuItem, DropdownMenuLabel, DropdownMenuSeparator } from "@/components/ui/dropdown-menu"
import { useState, useEffect, useMemo } from "react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DialogClose,
} from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Badge } from "@/components/ui/badge"
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog"
import { supabase } from "@/lib/supabase/client"
import { useToast } from "@/hooks/use-toast"
import { Separator } from "@/components/ui/separator"
import { cn } from "@/lib/utils"

function ClientForm({ client, onSave, onCancel }: { client?: Client, onSave: (client: Omit<Client, 'id' | 'created_at'>) => void, onCancel: () => void }) {
  const [name, setName] = useState(client?.name || '');
  const [email, setEmail] = useState(client?.email || '');
  const [phone, setPhone] = useState(client?.phone || '');
  const [status, setStatus] = useState(client?.status || 'Neutral');
  const [notes, setNotes] = useState(client?.notes || '');
  const [requirements, setRequirements] = useState(client?.requirements || '');


  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const newClient: Omit<Client, 'id' | 'created_at'> = {
      name,
      email,
      phone,
      status: status as Client['status'],
      notes,
      requirements,
    };
    onSave(newClient);
  };

  return (
    <form onSubmit={handleSubmit}>
      <div className="grid gap-4 py-4">
        <div className="grid grid-cols-4 items-center gap-4">
          <Label htmlFor="name" className="text-right">
            Name
          </Label>
          <Input id="name" value={name} onChange={(e) => setName(e.target.value)} className="col-span-3" required />
        </div>
        <div className="grid grid-cols-4 items-center gap-4">
          <Label htmlFor="email" className="text-right">
            Email
          </Label>
          <Input id="email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} className="col-span-3" required />
        </div>
        <div className="grid grid-cols-4 items-center gap-4">
          <Label htmlFor="phone" className="text-right">
            Phone
          </Label>
          <Input id="phone" type="tel" value={phone} onChange={(e) => setPhone(e.target.value)} className="col-span-3" required />
        </div>
        <div className="grid grid-cols-4 items-center gap-4">
            <Label htmlFor="status" className="text-right">
                Status
            </Label>
            <Select value={status} onValueChange={setStatus}>
                <SelectTrigger className="col-span-3">
                    <SelectValue placeholder="Select status" />
                </SelectTrigger>
                <SelectContent>
                    <SelectItem value="Interested">Interested</SelectItem>
                    <SelectItem value="Not Interested">Not Interested</SelectItem>
                    <SelectItem value="Neutral">Neutral</SelectItem>
                </SelectContent>
            </Select>
        </div>
         <div className="grid grid-cols-4 items-start gap-4">
          <Label htmlFor="requirements" className="text-right pt-2">
            Requirements
          </Label>
          <Textarea id="requirements" value={requirements} onChange={(e) => setRequirements(e.target.value)} className="col-span-3" placeholder="Describe client needs..." />
        </div>
        <div className="grid grid-cols-4 items-start gap-4">
          <Label htmlFor="notes" className="text-right pt-2">
            Notes
          </Label>
          <Textarea id="notes" value={notes} onChange={(e) => setNotes(e.target.value)} className="col-span-3" placeholder="Add any relevant notes..." />
        </div>
      </div>
      <DialogFooter>
        <DialogClose asChild>
            <Button type="button" variant="secondary" onClick={onCancel}>Cancel</Button>
        </DialogClose>
        <Button type="submit">Save</Button>
      </DialogFooter>
    </form>
  )
}

function ClientCard({ client, onEdit, onDelete }: { client: Client, onEdit: (client: Client) => void, onDelete: (id: string) => void }) {
  const [isEditDialogOpen, setIsEditDialogOpen] = useState(false);
  const { toast } = useToast();

  const handleSave = async (updatedClient: Omit<Client, 'id' | 'created_at'>) => {
    const { data, error } = await supabase
      .from('clients')
      .update(updatedClient)
      .eq('id', client.id)
      .select()
      .single();

    if (error) {
      toast({ variant: 'destructive', title: 'Error updating client', description: error.message });
    } else if (data) {
      onEdit(data);
      setIsEditDialogOpen(false);
      toast({ title: 'Client updated successfully' });
    }
  };
  
  const statusVariant = {
    'Interested': 'default',
    'Not Interested': 'destructive',
    'Neutral': 'secondary'
  } as const;


  return (
    <Card>
        <CardHeader>
            <div className="flex justify-between items-start">
                <div>
                    <CardTitle>{client.name}</CardTitle>
                    <div className={cn("text-sm text-muted-foreground")}>
                         <Badge variant={statusVariant[client.status]} className="mt-1">{client.status}</Badge>
                    </div>
                </div>
                 <Dialog open={isEditDialogOpen} onOpenChange={setIsEditDialogOpen}>
                    <AlertDialog>
                        <DropdownMenu>
                            <DropdownMenuTrigger asChild>
                                <Button aria-haspopup="true" size="icon" variant="ghost">
                                <MoreHorizontal className="h-4 w-4" />
                                <span className="sr-only">Toggle menu</span>
                                </Button>
                            </DropdownMenuTrigger>
                            <DropdownMenuContent align="end">
                                <DropdownMenuLabel>Actions</DropdownMenuLabel>
                                <DialogTrigger asChild>
                                    <DropdownMenuItem onSelect={(e) => e.preventDefault()}><Edit className="mr-2 h-4 w-4" />Edit</DropdownMenuItem>
                                </DialogTrigger>
                                <DropdownMenuSeparator />
                                <AlertDialogTrigger asChild>
                                    <DropdownMenuItem className="text-destructive" onSelect={(e) => e.preventDefault()}><Trash2 className="mr-2 h-4 w-4" />Delete</DropdownMenuItem>
                                </AlertDialogTrigger>
                            </DropdownMenuContent>
                        </DropdownMenu>
                         <AlertDialogContent>
                            <AlertDialogHeader>
                            <AlertDialogTitle>Are you absolutely sure?</AlertDialogTitle>
                            <AlertDialogDescription>
                                This action cannot be undone. This will permanently delete this client.
                            </AlertDialogDescription>
                            </AlertDialogHeader>
                            <AlertDialogFooter>
                            <AlertDialogCancel>Cancel</AlertDialogCancel>
                            <AlertDialogAction onClick={() => onDelete(client.id)}>Delete</AlertDialogAction>
                            </AlertDialogFooter>
                        </AlertDialogContent>
                    </AlertDialog>
                    <DialogContent className="sm:max-w-[525px]">
                        <DialogHeader>
                            <DialogTitle>Edit Client</DialogTitle>
                            <DialogDescription>
                                Make changes to the client details here. Click save when you're done.
                            </DialogDescription>
                        </DialogHeader>
                        <ClientForm client={client} onSave={handleSave} onCancel={() => setIsEditDialogOpen(false)} />
                    </DialogContent>
                </Dialog>
            </div>
        </CardHeader>
        <CardContent className="space-y-4 text-sm">
             <div className="flex items-center gap-2 text-muted-foreground">
                <Mail className="h-4 w-4" />
                <a href={`mailto:${client.email}`} className="hover:underline">{client.email}</a>
             </div>
              <div className="flex items-center gap-2 text-muted-foreground">
                <Phone className="h-4 w-4" />
                <span>{client.phone}</span>
             </div>
             <Separator />
             {client.requirements && (
                <div>
                    <h4 className="font-semibold mb-1">Requirements</h4>
                    <p className="text-muted-foreground whitespace-pre-wrap">{client.requirements}</p>
                </div>
             )}
             {client.notes && (
                <div>
                    <h4 className="font-semibold mb-1">Notes</h4>
                    <p className="text-muted-foreground whitespace-pre-wrap">{client.notes}</p>
                </div>
             )}
        </CardContent>
    </Card>
  )
}

export default function ClientsPage() {
  const [clients, setClients] = useState<Client[]>([]);
  const [isAddDialogOpen, setAddDialogOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage] = useState(6);
  const { toast } = useToast();

  async function fetchClients() {
    const { data, error } = await supabase.from('clients').select('*').order('created_at', { ascending: false });
    if (error) {
      toast({ variant: 'destructive', title: 'Error fetching clients', description: error.message });
    } else if(data) {
      setClients(data);
    }
  }

  useEffect(() => {
    fetchClients();
  }, []);

  const filteredClients = useMemo(() => {
    return clients.filter(client => {
      const searchLower = searchTerm.toLowerCase();
      const matchesSearch = 
        client.name.toLowerCase().includes(searchLower) ||
        client.email.toLowerCase().includes(searchLower) ||
        (client.notes && client.notes.toLowerCase().includes(searchLower)) ||
        (client.requirements && client.requirements.toLowerCase().includes(searchLower));

      const matchesStatus = statusFilter === 'All' || client.status === statusFilter;
      
      return matchesSearch && matchesStatus;
    });
  }, [clients, searchTerm, statusFilter]);

  const paginatedClients = useMemo(() => {
    const startIndex = (currentPage - 1) * itemsPerPage;
    return filteredClients.slice(startIndex, startIndex + itemsPerPage);
  }, [filteredClients, currentPage, itemsPerPage]);

  const totalPages = useMemo(() => {
    return Math.ceil(filteredClients.length / itemsPerPage);
  }, [filteredClients, itemsPerPage]);

  const handlePageChange = (newPage: number) => {
    if (newPage > 0 && newPage <= totalPages) {
      setCurrentPage(newPage);
    }
  };


  const handleAddClient = async (client: Omit<Client, 'id' | 'created_at'>) => {
    const { data, error } = await supabase.from('clients').insert(client).select().single();
    if (error) {
      toast({ variant: 'destructive', title: 'Error adding client', description: error.message });
    } else if (data) {
      setClients([data, ...clients]);
      setAddDialogOpen(false);
      toast({ title: 'Client added successfully' });
    }
  }

  const handleEditClient = (updatedClient: Client) => {
    setClients(clients.map(c => c.id === updatedClient.id ? updatedClient : c));
  }

  const handleDeleteClient = async (id: string) => {
    const { error } = await supabase.from('clients').delete().eq('id', id);
     if (error) {
        toast({ variant: 'destructive', title: 'Error deleting client', description: error.message });
    } else {
        setClients(clients.filter(c => c.id !== id));
        toast({ title: 'Client deleted successfully' });
    }
  }

  return (
    <div className="flex flex-col gap-6">
      <div className="flex items-center">
        <div className="space-y-1">
            <h1 className="text-3xl font-bold tracking-tight">Clients</h1>
            <p className="text-muted-foreground">Manage your client information and track their needs.</p>
        </div>
        <Dialog open={isAddDialogOpen} onOpenChange={setAddDialogOpen}>
            <DialogTrigger asChild>
                <Button className="ml-auto">
                <PlusCircle className="mr-2 h-4 w-4" /> Add Client
                </Button>
            </DialogTrigger>
            <DialogContent className="sm:max-w-[525px]">
                <DialogHeader>
                    <DialogTitle>Add New Client</DialogTitle>
                    <DialogDescription>
                        Fill in the details below to add a new client.
                    </DialogDescription>
                </DialogHeader>
                <ClientForm onSave={handleAddClient} onCancel={() => setAddDialogOpen(false)} />
            </DialogContent>
        </Dialog>
      </div>

      <div className="flex items-center gap-4">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input 
            placeholder="Search clients..."
            className="pl-10"
            value={searchTerm}
            onChange={(e) => { setSearchTerm(e.target.value); setCurrentPage(1); }}
          />
        </div>
        <Select value={statusFilter} onValueChange={(value) => { setStatusFilter(value); setCurrentPage(1); }}>
          <SelectTrigger className="w-[180px]">
            <SelectValue placeholder="Filter by status" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="All">All Statuses</SelectItem>
            <SelectItem value="Interested">Interested</SelectItem>
            <SelectItem value="Not Interested">Not Interested</SelectItem>
            <SelectItem value="Neutral">Neutral</SelectItem>
          </SelectContent>
        </Select>
      </div>
      
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {paginatedClients.map((client) => (
            <ClientCard key={client.id} client={client} onEdit={handleEditClient} onDelete={handleDeleteClient} />
        ))}
      </div>
       {filteredClients.length === 0 && (
         <Card className="flex flex-col items-center justify-center py-12 col-span-full">
            <CardHeader className="text-center">
                <CardTitle>No clients found</CardTitle>
                <CardDescription>
                    {searchTerm || statusFilter !== 'All' 
                        ? "No clients match your search criteria." 
                        : 'Click "Add Client" to get started.'}
                </CardDescription>
            </CardHeader>
         </Card>
      )}

      {totalPages > 1 && (
        <div className="flex items-center justify-between">
            <div className="text-sm text-muted-foreground">
                Showing {paginatedClients.length} of {filteredClients.length} results. Page {currentPage} of {totalPages}.
            </div>
            <div className="flex items-center gap-2">
                <Button 
                    variant="outline" 
                    onClick={() => handlePageChange(currentPage - 1)} 
                    disabled={currentPage === 1}
                >
                    Previous
                </Button>
                <Button 
                    variant="outline" 
                    onClick={() => handlePageChange(currentPage + 1)} 
                    disabled={currentPage === totalPages}
                >
                    Next
                </Button>
            </div>
        </div>
      )}
    </div>
  )
}
