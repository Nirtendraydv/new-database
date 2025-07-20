
'use client';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { businesses as initialBusinesses, type Business } from "@/lib/data"
import { PlusCircle, MoreHorizontal } from "lucide-react"
import { DropdownMenu, DropdownMenuTrigger, DropdownMenuContent, DropdownMenuItem, DropdownMenuLabel, DropdownMenuSeparator } from "@/components/ui/dropdown-menu"
import { useState, useEffect } from "react";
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
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"

function BusinessForm({ business, onSave, onCancel }: { business?: Business, onSave: (business: Business) => void, onCancel: () => void }) {
  const [name, setName] = useState(business?.name || '');
  const [category, setCategory] = useState(business?.category || '');
  const [contact, setContact] = useState(business?.contact || '');
  const [website, setWebsite] = useState(business?.website || '');
  const [status, setStatus] = useState(business?.status || 'Active');
  const [description, setDescription] = useState(business?.description || '');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const newBusiness: Business = {
      id: business?.id || new Date().toISOString(),
      name,
      category,
      contact,
      website,
      status: status as Business['status'],
      description,
      joinedDate: business?.joinedDate || new Date().toLocaleDateString('en-CA'),
    };
    onSave(newBusiness);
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
          <Label htmlFor="category" className="text-right">
            Category
          </Label>
          <Input id="category" value={category} onChange={(e) => setCategory(e.target.value)} className="col-span-3" required />
        </div>
        <div className="grid grid-cols-4 items-center gap-4">
          <Label htmlFor="contact" className="text-right">
            Contact
          </Label>
          <Input id="contact" type="email" value={contact} onChange={(e) => setContact(e.target.value)} className="col-span-3" required />
        </div>
        <div className="grid grid-cols-4 items-center gap-4">
          <Label htmlFor="website" className="text-right">
            Website
          </Label>
          <Input id="website" value={website} onChange={(e) => setWebsite(e.target.value)} className="col-span-3" />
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
                    <SelectItem value="Active">Active</SelectItem>
                    <SelectItem value="Inactive">Inactive</SelectItem>
                </SelectContent>
            </Select>
        </div>
        <div className="grid grid-cols-4 items-start gap-4">
          <Label htmlFor="description" className="text-right pt-2">
            Description
          </Label>
          <Textarea id="description" value={description} onChange={(e) => setDescription(e.target.value)} className="col-span-3" />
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

function BusinessRow({ business, onEdit, onDelete }: { business: Business, onEdit: (business: Business) => void, onDelete: (id: string) => void }) {
  return (
    <TableRow>
      <TableCell className="font-medium">{business.name}</TableCell>
      <TableCell>
        <Badge variant="outline">{business.category}</Badge>
      </TableCell>
      <TableCell>
        <Badge variant={business.status === 'Active' ? 'default' : 'secondary'}>
            {business.status}
        </Badge>
      </TableCell>
      <TableCell>{business.joinedDate}</TableCell>
      <TableCell>
        <Dialog>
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
                        <DropdownMenuItem onSelect={(e) => e.preventDefault()}>Edit</DropdownMenuItem>
                    </DialogTrigger>
                    <DropdownMenuSeparator />
                     <AlertDialogTrigger asChild>
                        <DropdownMenuItem className="text-destructive" onSelect={(e) => e.preventDefault()}>Delete</DropdownMenuItem>
                    </AlertDialogTrigger>
                </DropdownMenuContent>
                </DropdownMenu>
                 <AlertDialogContent>
                    <AlertDialogHeader>
                    <AlertDialogTitle>Are you absolutely sure?</AlertDialogTitle>
                    <AlertDialogDescription>
                        This action cannot be undone. This will permanently delete this business.
                    </AlertDialogDescription>
                    </AlertDialogHeader>
                    <AlertDialogFooter>
                    <AlertDialogCancel>Cancel</AlertDialogCancel>
                    <AlertDialogAction onClick={() => onDelete(business.id)}>Delete</AlertDialogAction>
                    </AlertDialogFooter>
                </AlertDialogContent>
            </AlertDialog>
            <DialogContent className="sm:max-w-[525px]">
                <DialogHeader>
                    <DialogTitle>Edit Business</DialogTitle>
                    <DialogDescription>
                        Make changes to the business details here. Click save when you're done.
                    </DialogDescription>
                </DialogHeader>
                <BusinessForm business={business} onSave={(updatedBusiness) => onEdit(updatedBusiness)} onCancel={() => {}} />
            </DialogContent>
        </Dialog>
      </TableCell>
    </TableRow>
  )
}

export default function BusinessesPage() {
  const [businesses, setBusinesses] = useState<Business[]>([]);
  const [isAddDialogOpen, setAddDialogOpen] = useState(false);

  useEffect(() => {
    const storedBusinesses = localStorage.getItem('businesses');
    if (storedBusinesses) {
      setBusinesses(JSON.parse(storedBusinesses));
    } else {
      setBusinesses(initialBusinesses);
    }
  }, []);

  const updateBusinesses = (newBusinesses: Business[]) => {
    setBusinesses(newBusinesses);
    localStorage.setItem('businesses', JSON.stringify(newBusinesses));
  }

  const handleAddBusiness = (business: Business) => {
    const newBusinesses = [...businesses, business];
    updateBusinesses(newBusinesses);
    setAddDialogOpen(false);
  }

  const handleEditBusiness = (updatedBusiness: Business) => {
    const newBusinesses = businesses.map(b => b.id === updatedBusiness.id ? updatedBusiness : b);
    updateBusinesses(newBusinesses);
  }

  const handleDeleteBusiness = (id: string) => {
    const newBusinesses = businesses.filter(b => b.id !== id);
    updateBusinesses(newBusinesses);
  }
  
  return (
    <div className="flex flex-col gap-6">
      <div className="flex items-center">
        <h1 className="text-3xl font-bold tracking-tight">Businesses</h1>
        <Dialog open={isAddDialogOpen} onOpenChange={setAddDialogOpen}>
            <DialogTrigger asChild>
                <Button className="ml-auto">
                    <PlusCircle className="mr-2 h-4 w-4" /> Add Business
                </Button>
            </DialogTrigger>
            <DialogContent className="sm:max-w-[525px]">
                <DialogHeader>
                <DialogTitle>Add New Business</DialogTitle>
                <DialogDescription>
                    Fill in the details below to add a new business.
                </DialogDescription>
                </DialogHeader>
                <BusinessForm onSave={handleAddBusiness} onCancel={() => setAddDialogOpen(false)} />
            </DialogContent>
        </Dialog>
      </div>
      <Card>
        <CardHeader>
          <CardTitle>Business Directory</CardTitle>
          <CardDescription>
            Manage your business listings and view their details.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Name</TableHead>
                <TableHead>Category</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Joined Date</TableHead>
                <TableHead>
                  <span className="sr-only">Actions</span>
                </TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {businesses.map((business) => (
                <BusinessRow key={business.id} business={business} onEdit={handleEditBusiness} onDelete={handleDeleteBusiness} />
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  )
}
