import { useEffect, useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { Ticket, LogOut, Plus, DollarSign, TrendingUp, QrCode, Edit } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { useAuth } from '@/contexts/AuthContext';
import { mockEvents } from '@/data/mockData';
import { useToast } from '@/components/ui/use-toast';

export default function SubAdminDashboard() {
  const navigate = useNavigate();
  const { toast } = useToast();
  const { isAuthenticated, role, logout, userId } = useAuth();
  const [isCreateDialogOpen, setIsCreateDialogOpen] = useState(false);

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
  const myEvents = mockEvents.filter(event => event.subAdminId === userId);
  
  // Calculate analytics
  const totalTicketsSold = myEvents.reduce((sum, event) => sum + event.soldTickets, 0);
  const totalRevenue = myEvents.reduce((sum, event) => sum + (event.soldTickets * event.price), 0);
  const potentialRevenue = myEvents.reduce((sum, event) => sum + (event.totalTickets * event.price), 0);

  const handleCreateEvent = (e: React.FormEvent) => {
    e.preventDefault();
    toast({
      title: 'Event Created',
      description: 'Your event has been created successfully',
    });
    setIsCreateDialogOpen(false);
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
                    <Input id="title" placeholder="Summer Music Festival" required />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="venue">Venue</Label>
                    <Input id="venue" placeholder="Central Park Arena" required />
                  </div>
                </div>
                
                <div className="space-y-2">
                  <Label htmlFor="description">Description</Label>
                  <Textarea id="description" placeholder="Event description..." required />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="date">Date</Label>
                    <Input id="date" type="date" required />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="time">Time</Label>
                    <Input id="time" type="time" required />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="price">Ticket Price ($)</Label>
                    <Input id="price" type="number" placeholder="75" required />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="tickets">Total Tickets</Label>
                    <Input id="tickets" type="number" placeholder="500" required />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="image">Image URL</Label>
                  <Input id="image" type="url" placeholder="https://..." required />
                </div>

                <Button type="submit" className="w-full text-sm sm:text-base">Create Event</Button>
              </form>
            </DialogContent>
          </Dialog>
        </div>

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
                            <Button variant="outline" size="sm" className="text-xs px-2">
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
