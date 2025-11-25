import { useEffect, useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { Ticket, LogOut, Plus, DollarSign, TrendingUp, QrCode, Edit, Trash2, User } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle } from '@/components/ui/alert-dialog';
import { useAuth } from '@/contexts/AuthContext';
import { getEvents, addEvent, updateEvent, deleteEvent, getTickets, getUsers } from '@/data/mockData';
import { useToast } from '@/components/ui/use-toast';
import { Event } from '@/types';

export default function SubAdminDashboard() {
  const navigate = useNavigate();
  const { toast } = useToast();
  const { isAuthenticated, role, logout, userId } = useAuth();
  const [isCreateDialogOpen, setIsCreateDialogOpen] = useState(false);
  const [isEditDialogOpen, setIsEditDialogOpen] = useState(false);
  const [isDeleteDialogOpen, setIsDeleteDialogOpen] = useState(false);
  const [selectedEvent, setSelectedEvent] = useState<Event | null>(null);
  const [events, setEvents] = useState(getEvents());
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    venue: '',
    date: '',
    time: '',
    price: '',
    totalTickets: '',
    image: '',
  });

  useEffect(() => {
    if (!isAuthenticated || role !== 'subadmin') {
      navigate('/login/subadmin');
    }
  }, [isAuthenticated, role, navigate]);

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  // Filter events for this sub admin
  const myEvents = events.filter(event => event.subAdminId === userId);
  
  // Calculate analytics
  const totalTicketsSold = myEvents.reduce((sum, event) => sum + event.soldTickets, 0);
  const totalRevenue = myEvents.reduce((sum, event) => sum + (event.soldTickets * event.price), 0);
  const potentialRevenue = myEvents.reduce((sum, event) => sum + (event.totalTickets * event.price), 0);

  const resetForm = () => {
    setFormData({
      title: '',
      description: '',
      venue: '',
      date: '',
      time: '',
      price: '',
      totalTickets: '',
      image: '',
    });
  };

  const handleCreateEvent = (e: React.FormEvent) => {
    e.preventDefault();
    
    const newEvent: Event = {
      id: `event-${Date.now()}`,
      title: formData.title,
      description: formData.description,
      venue: formData.venue,
      date: formData.date,
      time: formData.time,
      price: parseFloat(formData.price),
      totalTickets: parseInt(formData.totalTickets),
      soldTickets: 0,
      image: formData.image,
      subAdminId: userId || '',
      createdAt: new Date().toISOString(),
    };

    addEvent(newEvent);
    setEvents(getEvents());
    
    toast({
      title: 'Event Created',
      description: 'Your event has been created successfully',
    });
    
    resetForm();
    setIsCreateDialogOpen(false);
  };

  const handleEditClick = (event: Event) => {
    setSelectedEvent(event);
    setFormData({
      title: event.title,
      description: event.description,
      venue: event.venue,
      date: event.date,
      time: event.time,
      price: event.price.toString(),
      totalTickets: event.totalTickets.toString(),
      image: event.image,
    });
    setIsEditDialogOpen(true);
  };

  const handleUpdateEvent = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!selectedEvent) return;

    updateEvent(selectedEvent.id, {
      title: formData.title,
      description: formData.description,
      venue: formData.venue,
      date: formData.date,
      time: formData.time,
      price: parseFloat(formData.price),
      totalTickets: parseInt(formData.totalTickets),
      image: formData.image,
    });

    setEvents(getEvents());
    
    toast({
      title: 'Event Updated',
      description: 'Your event has been updated successfully',
    });
    
    resetForm();
    setSelectedEvent(null);
    setIsEditDialogOpen(false);
  };

  const handleDeleteClick = (event: Event) => {
    setSelectedEvent(event);
    setIsDeleteDialogOpen(true);
  };

  const handleDeleteConfirm = () => {
    if (!selectedEvent) return;

    deleteEvent(selectedEvent.id);
    setEvents(getEvents());
    
    toast({
      title: 'Event Deleted',
      description: 'The event has been deleted successfully',
    });
    
    setSelectedEvent(null);
    setIsDeleteDialogOpen(false);
  };

  const handleGenerateQR = (eventId: string) => {
    toast({
      title: 'QR Code Generated',
      description: 'Marketing QR code has been generated and downloaded',
    });
  };

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Header */}
      <header className="bg-white border-b sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4 flex justify-between items-center">
          <div className="flex items-center gap-2">
            <Ticket className="h-8 w-8 text-blue-600" />
            <div>
              <h1 className="text-2xl font-bold text-slate-900">TicketHub</h1>
              <p className="text-xs text-slate-600">Sub Admin Dashboard</p>
            </div>
          </div>
          <div className="flex flex-wrap gap-2 sm:gap-4 items-center">
            <Link to="/">
              <Button variant="ghost" className="text-xs sm:text-sm px-2 sm:px-4">View Site</Button>
            </Link>
            <Button variant="outline" onClick={handleLogout} className="text-xs sm:text-sm px-2 sm:px-4">
              <LogOut className="h-3 w-3 sm:h-4 sm:w-4 mr-1 sm:mr-2" />
              <span className="hidden sm:inline">Logout</span>
              <span className="sm:hidden">Out</span>
            </Button>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8">
        <div className="flex justify-between items-center mb-8">
          <h2 className="text-3xl font-bold text-slate-900">My Events</h2>
          
          <Dialog open={isCreateDialogOpen} onOpenChange={setIsCreateDialogOpen}>
            <DialogTrigger asChild>
              <Button className="text-xs sm:text-sm px-2 sm:px-4">
                <Plus className="h-3 w-3 sm:h-4 sm:w-4 mr-1 sm:mr-2" />
                <span className="hidden sm:inline">Create Event</span>
                <span className="sm:hidden">Create</span>
              </Button>
            </DialogTrigger>
            <DialogContent className="max-w-2xl bg-white">
              <DialogHeader>
                <DialogTitle>Create New Event</DialogTitle>
              </DialogHeader>
              <form onSubmit={handleCreateEvent} className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="title">Event Title</Label>
                    <Input 
                      id="title" 
                      placeholder="Summer Music Festival" 
                      value={formData.title}
                      onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                      required 
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="venue">Venue</Label>
                    <Input 
                      id="venue" 
                      placeholder="Central Park Arena" 
                      value={formData.venue}
                      onChange={(e) => setFormData({ ...formData, venue: e.target.value })}
                      required 
                    />
                  </div>
                </div>
                
                <div className="space-y-2">
                  <Label htmlFor="description">Description</Label>
                  <Textarea 
                    id="description" 
                    placeholder="Event description..." 
                    value={formData.description}
                    onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                    required 
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="date">Date</Label>
                    <Input 
                      id="date" 
                      type="date" 
                      value={formData.date}
                      onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                      required 
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="time">Time</Label>
                    <Input 
                      id="time" 
                      type="time" 
                      value={formData.time}
                      onChange={(e) => setFormData({ ...formData, time: e.target.value })}
                      required 
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="price">Ticket Price ($)</Label>
                    <Input 
                      id="price" 
                      type="number" 
                      placeholder="75" 
                      value={formData.price}
                      onChange={(e) => setFormData({ ...formData, price: e.target.value })}
                      required 
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="tickets">Total Tickets</Label>
                    <Input 
                      id="tickets" 
                      type="number" 
                      placeholder="500" 
                      value={formData.totalTickets}
                      onChange={(e) => setFormData({ ...formData, totalTickets: e.target.value })}
                      required 
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="image">Image URL</Label>
                  <Input 
                    id="image" 
                    type="url" 
                    placeholder="https://images.unsplash.com/..." 
                    value={formData.image}
                    onChange={(e) => setFormData({ ...formData, image: e.target.value })}
                    required 
                  />
                </div>

                <Button type="submit" className="w-full text-sm sm:text-base">Create Event</Button>
              </form>
            </DialogContent>
          </Dialog>
        </div>

        {/* Edit Event Dialog */}
        <Dialog open={isEditDialogOpen} onOpenChange={setIsEditDialogOpen}>
          <DialogContent className="max-w-2xl bg-white max-h-[90vh] overflow-y-auto">
            <DialogHeader>
              <DialogTitle>Edit Event</DialogTitle>
            </DialogHeader>
            <form onSubmit={handleUpdateEvent} className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="edit-title">Event Title</Label>
                  <Input 
                    id="edit-title" 
                    placeholder="Summer Music Festival" 
                    value={formData.title}
                    onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                    required 
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="edit-venue">Venue</Label>
                  <Input 
                    id="edit-venue" 
                    placeholder="Central Park Arena" 
                    value={formData.venue}
                    onChange={(e) => setFormData({ ...formData, venue: e.target.value })}
                    required 
                  />
                </div>
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="edit-description">Description</Label>
                <Textarea 
                  id="edit-description" 
                  placeholder="Event description..." 
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  required 
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="edit-date">Date</Label>
                  <Input 
                    id="edit-date" 
                    type="date" 
                    value={formData.date}
                    onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                    required 
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="edit-time">Time</Label>
                  <Input 
                    id="edit-time" 
                    type="time" 
                    value={formData.time}
                    onChange={(e) => setFormData({ ...formData, time: e.target.value })}
                    required 
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="edit-price">Ticket Price ($)</Label>
                  <Input 
                    id="edit-price" 
                    type="number" 
                    placeholder="75" 
                    value={formData.price}
                    onChange={(e) => setFormData({ ...formData, price: e.target.value })}
                    required 
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="edit-tickets">Total Tickets</Label>
                  <Input 
                    id="edit-tickets" 
                    type="number" 
                    placeholder="500" 
                    value={formData.totalTickets}
                    onChange={(e) => setFormData({ ...formData, totalTickets: e.target.value })}
                    required 
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="edit-image">Image URL</Label>
                <Input 
                  id="edit-image" 
                  type="url" 
                  placeholder="https://images.unsplash.com/..." 
                  value={formData.image}
                  onChange={(e) => setFormData({ ...formData, image: e.target.value })}
                  required 
                />
              </div>

              <Button type="submit" className="w-full text-sm sm:text-base">Update Event</Button>
            </form>
          </DialogContent>
        </Dialog>

        {/* Delete Confirmation Dialog */}
        <AlertDialog open={isDeleteDialogOpen} onOpenChange={setIsDeleteDialogOpen}>
          <AlertDialogContent className="bg-white">
            <AlertDialogHeader>
              <AlertDialogTitle>Are you sure?</AlertDialogTitle>
              <AlertDialogDescription>
                This will permanently delete "{selectedEvent?.title}". This action cannot be undone.
              </AlertDialogDescription>
            </AlertDialogHeader>
            <AlertDialogFooter>
              <AlertDialogCancel>Cancel</AlertDialogCancel>
              <AlertDialogAction onClick={handleDeleteConfirm} className="bg-red-600 hover:bg-red-700">
                Delete
              </AlertDialogAction>
            </AlertDialogFooter>
          </AlertDialogContent>
        </AlertDialog>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <Card className="bg-white">
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-slate-600">My Events</CardTitle>
              <Ticket className="h-4 w-4 text-slate-600" />
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-slate-900">{myEvents.length}</div>
              <p className="text-xs text-slate-600 mt-1">Total events created</p>
            </CardContent>
          </Card>

          <Card className="bg-white">
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-slate-600">Revenue Generated</CardTitle>
              <DollarSign className="h-4 w-4 text-green-600" />
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-green-600">${totalRevenue.toLocaleString()}</div>
              <p className="text-xs text-slate-600 mt-1">{totalTicketsSold} tickets sold</p>
            </CardContent>
          </Card>

          <Card className="bg-white">
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-slate-600">Potential Revenue</CardTitle>
              <TrendingUp className="h-4 w-4 text-blue-600" />
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-blue-600">${potentialRevenue.toLocaleString()}</div>
              <p className="text-xs text-slate-600 mt-1">If all tickets sold</p>
            </CardContent>
          </Card>
        </div>

        {/* Events Table */}
        <Card className="bg-white">
          <CardHeader>
            <CardTitle>Event Performance</CardTitle>
          </CardHeader>
          <CardContent>
            {myEvents.length === 0 ? (
              <div className="text-center py-12">
                <Ticket className="h-12 w-12 text-slate-300 mx-auto mb-4" />
                <p className="text-slate-600 mb-4">No events created yet</p>
                <Button onClick={() => setIsCreateDialogOpen(true)} className="text-xs sm:text-sm px-2 sm:px-4">
                  <Plus className="h-3 w-3 sm:h-4 sm:w-4 mr-1 sm:mr-2" />
                  <span className="hidden sm:inline">Create Your First Event</span>
                  <span className="sm:hidden">Create Event</span>
                </Button>
              </div>
            ) : (
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Event</TableHead>
                    <TableHead>Date</TableHead>
                    <TableHead>Sold / Total</TableHead>
                    <TableHead>Revenue</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead>Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {myEvents.map((event) => {
                    const revenue = event.soldTickets * event.price;
                    const soldPercentage = (event.soldTickets / event.totalTickets) * 100;
                    const isSoldOut = event.soldTickets === event.totalTickets;
                    const remaining = event.totalTickets - event.soldTickets;
                    
                    return (
                      <TableRow key={event.id}>
                        <TableCell>
                          <div className="flex items-center gap-3">
                            <img 
                              src={event.image} 
                              alt={event.title}
                              className="w-12 h-12 object-cover rounded"
                            />
                            <div>
                              <p className="font-medium">{event.title}</p>
                              <p className="text-xs text-slate-600">{event.venue}</p>
                            </div>
                          </div>
                        </TableCell>
                        <TableCell>{new Date(event.date).toLocaleDateString()}</TableCell>
                        <TableCell>
                          <div>
                            <p className="font-medium">{event.soldTickets} / {event.totalTickets}</p>
                            <div className="w-full bg-slate-200 rounded-full h-1.5 mt-1">
                              <div 
                                className="bg-blue-600 h-1.5 rounded-full"
                                style={{ width: `${soldPercentage}%` }}
                              />
                            </div>
                            <p className="text-xs text-slate-600 mt-1">{remaining} remaining</p>
                          </div>
                        </TableCell>
                        <TableCell>
                          <div>
                            <p className="font-semibold text-green-600">${revenue.toLocaleString()}</p>
                            <p className="text-xs text-slate-600">
                              / ${(event.totalTickets * event.price).toLocaleString()}
                            </p>
                          </div>
                        </TableCell>
                        <TableCell>
                          {isSoldOut ? (
                            <Badge variant="destructive">Sold Out</Badge>
                          ) : (
                            <Badge variant="default">On Sale</Badge>
                          )}
                        </TableCell>
                        <TableCell>
                          <div className="flex flex-wrap gap-2">
                            <Button 
                              variant="outline" 
                              size="sm" 
                              className="text-xs px-2"
                              onClick={() => handleEditClick(event)}
                            >
                              <Edit className="h-3 w-3 mr-1" />
                              <span className="hidden sm:inline">Edit</span>
                            </Button>
                            <Button 
                              variant="outline" 
                              size="sm"
                              onClick={() => handleGenerateQR(event.id)}
                              className="text-xs px-2"
                            >
                              <QrCode className="h-3 w-3 mr-1" />
                              <span className="hidden sm:inline">QR</span>
                            </Button>
                            <Button 
                              variant="outline" 
                              size="sm"
                              onClick={() => handleDeleteClick(event)}
                              className="text-xs px-2 text-red-600 hover:text-red-700 hover:bg-red-50"
                            >
                              <Trash2 className="h-3 w-3 mr-1" />
                              <span className="hidden sm:inline">Delete</span>
                            </Button>
                          </div>
                        </TableCell>
                      </TableRow>
                    );
                  })}
                </TableBody>
              </Table>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
