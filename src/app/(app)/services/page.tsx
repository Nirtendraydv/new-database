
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
import { Button } from "@/components/ui/button"
import { type Service } from "@/lib/data"
import { PlusCircle, MoreHorizontal, Star } from "lucide-react"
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
import { Textarea } from "@/components/ui/textarea"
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
import { Switch } from "@/components/ui/switch"
import { Badge } from "@/components/ui/badge"

function ServiceForm({ service, onSave, onCancel }: { service?: Service, onSave: (service: Omit<Service, 'id' | 'created_at'>) => void, onCancel: () => void }) {
  const [name, setName] = useState(service?.name || '');
  const [description, setDescription] = useState(service?.description || '');
  const [price, setPrice] = useState(service?.price || 0);
  const [category, setCategory] = useState(service?.category || '');
  const [duration, setDuration] = useState(service?.duration || '');
  const [availability, setAvailability] = useState(service?.availability || '');
  const [targetAudience, setTargetAudience] = useState(service?.target_audience || '');
  const [prerequisites, setPrerequisites] = useState(service?.prerequisites || '');
  const [serviceLocation, setServiceLocation] = useState(service?.service_location || '');
  const [isFeatured, setIsFeatured] = useState(service?.is_featured || false);


  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const newService: Omit<Service, 'id' | 'created_at'> = {
      name,
      description,
      price: Number(price),
      category,
      duration,
      availability,
      target_audience: targetAudience,
      prerequisites,
      service_location: serviceLocation,
      is_featured: isFeatured,
    };
    onSave(newService);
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
        <div className="grid grid-cols-4 items-start gap-4">
          <Label htmlFor="description" className="text-right pt-2">
            Description
          </Label>
          <Textarea id="description" value={description} onChange={(e) => setDescription(e.target.value)} className="col-span-3" required />
        </div>
        <div className="grid grid-cols-4 items-center gap-4">
          <Label htmlFor="price" className="text-right">
            Price ($)
          </Label>
          <Input id="price" type="number" value={price} onChange={(e) => setPrice(Number(e.target.value))} className="col-span-3" required />
        </div>
         <div className="grid grid-cols-4 items-center gap-4">
          <Label htmlFor="category" className="text-right">
            Category
          </Label>
          <Input id="category" value={category} onChange={(e) => setCategory(e.target.value)} className="col-span-3" required />
        </div>
         <div className="grid grid-cols-4 items-center gap-4">
          <Label htmlFor="duration" className="text-right">
            Duration
          </Label>
          <Input id="duration" value={duration} onChange={(e) => setDuration(e.target.value)} className="col-span-3" placeholder="e.g., 3 months" />
        </div>
        <div className="grid grid-cols-4 items-center gap-4">
          <Label htmlFor="availability" className="text-right">
            Availability
          </Label>
          <Input id="availability" value={availability} onChange={(e) => setAvailability(e.target.value)} className="col-span-3" placeholder="e.g., Weekdays, 9am-5pm" />
        </div>
        <div className="grid grid-cols-4 items-center gap-4">
          <Label htmlFor="target_audience" className="text-right">
            Target Audience
          </Label>
          <Input id="target_audience" value={targetAudience} onChange={(e) => setTargetAudience(e.target.value)} className="col-span-3" placeholder="e.g., Small Businesses" />
        </div>
        <div className="grid grid-cols-4 items-center gap-4">
          <Label htmlFor="prerequisites" className="text-right">
            Prerequisites
          </Label>
          <Input id="prerequisites" value={prerequisites} onChange={(e) => setPrerequisites(e.target.value)} className="col-span-3" placeholder="e.g., None" />
        </div>
        <div className="grid grid-cols-4 items-center gap-4">
          <Label htmlFor="service_location" className="text-right">
            Location
          </Label>
          <Input id="service_location" value={serviceLocation} onChange={(e) => setServiceLocation(e.target.value)} className="col-span-3" placeholder="e.g., Online, On-site" />
        </div>
        <div className="grid grid-cols-4 items-center gap-4">
          <Label htmlFor="is_featured" className="text-right">
            Featured Service
          </Label>
          <Switch id="is_featured" checked={isFeatured} onCheckedChange={setIsFeatured} />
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

function ServiceRow({ service, onEdit, onDelete }: { service: Service, onEdit: (service: Service) => void, onDelete: (id: string) => void }) {
  const [isEditDialogOpen, setIsEditDialogOpen] = useState(false);
  const { toast } = useToast();

  const handleSave = async (updatedService: Omit<Service, 'id' | 'created_at'>) => {
    const { data, error } = await supabase
      .from('services')
      .update(updatedService)
      .eq('id', service.id)
      .select()
      .single();

    if (error) {
      toast({ variant: 'destructive', title: 'Error updating service', description: error.message });
    } else if (data) {
      onEdit(data);
      setIsEditDialogOpen(false);
      toast({ title: 'Service updated successfully' });
    }
  };
  return (
    <TableRow>
      <TableCell className="font-medium">
        <div className="flex items-center gap-2">
            {service.name}
            {service.is_featured && <Star className="h-4 w-4 text-primary fill-current" />}
        </div>
      </TableCell>
      <TableCell>
        <Badge variant="outline">{service.category}</Badge>
      </TableCell>
      <TableCell>${service.price.toFixed(2)}</TableCell>
      <TableCell>{service.duration}</TableCell>
      <TableCell>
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
                        This action cannot be undone. This will permanently delete this service.
                    </AlertDialogDescription>
                    </AlertDialogHeader>
                    <AlertDialogFooter>
                    <AlertDialogCancel>Cancel</AlertDialogCancel>
                    <AlertDialogAction onClick={() => onDelete(service.id)}>Delete</AlertDialogAction>
                    </AlertDialogFooter>
                </AlertDialogContent>
            </AlertDialog>
            <DialogContent className="sm:max-w-[525px]">
                <DialogHeader>
                    <DialogTitle>Edit Service</DialogTitle>
                    <DialogDescription>
                        Make changes to the service details here. Click save when you're done.
                    </DialogDescription>
                </DialogHeader>
                <ServiceForm service={service} onSave={handleSave} onCancel={() => setIsEditDialogOpen(false)} />
            </DialogContent>
        </Dialog>
      </TableCell>
    </TableRow>
  )
}

export default function ServicesPage() {
  const [services, setServices] = useState<Service[]>([]);
  const [isAddDialogOpen, setAddDialogOpen] = useState(false);
  const { toast } = useToast();

  async function fetchServices() {
    const { data, error } = await supabase.from('services').select('*').order('created_at', { ascending: false });
    if (error) {
      toast({ variant: 'destructive', title: 'Error fetching services', description: error.message });
    } else if (data) {
      setServices(data);
    }
  }

  useEffect(() => {
    fetchServices();
  }, []);

  const handleAddService = async (service: Omit<Service, 'id' | 'created_at'>) => {
    const { data, error } = await supabase.from('services').insert(service).select().single();
    if (error) {
      toast({ variant: 'destructive', title: 'Error adding service', description: error.message });
    } else if (data) {
      setServices([data, ...services]);
      setAddDialogOpen(false);
      toast({ title: 'Service added successfully' });
    }
  }

  const handleEditService = (updatedService: Service) => {
    setServices(services.map(s => s.id === updatedService.id ? updatedService : s));
  }

  const handleDeleteService = async (id: string) => {
    const { error } = await supabase.from('services').delete().eq('id', id);
    if (error) {
      toast({ variant: 'destructive', title: 'Error deleting service', description: error.message });
    } else {
      setServices(services.filter(s => s.id !== id));
      toast({ title: 'Service deleted successfully' });
    }
  }
  
  return (
    <div className="flex flex-col gap-6">
      <div className="flex items-center">
        <h1 className="text-3xl font-bold tracking-tight">Services</h1>
        <Dialog open={isAddDialogOpen} onOpenChange={setAddDialogOpen}>
            <DialogTrigger asChild>
                <Button className="ml-auto">
                <PlusCircle className="mr-2 h-4 w-4" /> Add Service
                </Button>
            </DialogTrigger>
            <DialogContent className="sm:max-w-[525px]">
                <DialogHeader>
                    <DialogTitle>Add New Service</DialogTitle>
                    <DialogDescription>
                        Fill in the details below to add a new service.
                    </DialogDescription>
                </DialogHeader>
                <ServiceForm onSave={handleAddService} onCancel={() => setAddDialogOpen(false)} />
            </DialogContent>
        </Dialog>
      </div>
      <Card>
        <CardHeader>
          <CardTitle>Service Management</CardTitle>
          <CardDescription>
            Add, edit, and manage the services you offer.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Name</TableHead>
                <TableHead>Category</TableHead>
                <TableHead>Price</TableHead>
                <TableHead>Duration</TableHead>
                <TableHead>
                  <span className="sr-only">Actions</span>
                </TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {services.map((service) => (
                <ServiceRow key={service.id} service={service} onEdit={handleEditService} onDelete={handleDeleteService} />
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  )
}

    